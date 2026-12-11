import { createHash } from "node:crypto";
import { company } from "@/lib/company";
import { contactEmailConfigured, sendContactMail } from "@/lib/contact-mail";
import { contactLimits, requestTypes, services, supports } from "@/lib/contact-rules";

export const runtime = "nodejs";
// Défense locale à l’instance ; compléter par une limite distribuée au niveau de l’hébergeur.
const attempts = new Map<string, { count: number; expires: number }>();
function limited(key: string, max: number) {
  const now = Date.now();
  for (const [id, entry] of attempts) if (entry.expires <= now) attempts.delete(id);
  const entry = attempts.get(key) ?? { count: 0, expires: now + 600_000 };
  entry.count++;
  attempts.set(key, entry);
  return entry.count > max;
}
function reply(status: number, message: string) {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const expectedOrigin = process.env.NODE_ENV === "production" ? company.siteUrl : new URL(request.url).origin;
  if (origin !== expectedOrigin || request.headers.get("sec-fetch-site") === "cross-site") return reply(403, "Origine de la demande non autorisée.");
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return reply(415, "Format de formulaire non accepté.");
  if (limited("global", 30)) return reply(429, "Trop de demandes. Réessayez dans quelques minutes ou contactez-nous directement.");
  const length = Number(request.headers.get("content-length"));
  if (length > contactLimits.maxBodyBytes) return reply(413, "Votre demande dépasse 2,5 Mo.");
  // Limite effective même en l’absence de Content-Length, avant décodage multipart.
  const reader = request.body?.getReader();
  if (!reader) return reply(400, "Formulaire manquant.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > contactLimits.maxBodyBytes) { await reader.cancel(); return reply(413, "Votre demande dépasse 2,5 Mo."); }
      chunks.push(value);
    }
    const form = await new Response(Buffer.concat(chunks), { headers: { "Content-Type": request.headers.get("content-type")! } }).formData();
    const fields: Record<string, string> = {};
    const required = ["lastName", "firstName", "phone", "email", "postalCode", "city", "requestType", "service", "support", "description"];
    for (const key of [...required, "company", "surface", "website", "startedAt"]) {
      const entries = form.getAll(key);
      const value = entries[0] ?? "";
      if (entries.length > 1 || typeof value !== "string" || value.length > (key === "description" ? 5000 : 254)) return reply(400, "Un champ est invalide ou trop long.");
      fields[key] = value.trim();
    }
    if (fields.website) return reply(400, "Demande non acceptée. Contactez-nous directement si nécessaire.");
    const elapsed = Date.now() - Number(fields.startedAt);
    if (!Number.isFinite(elapsed) || elapsed < 3000 || elapsed > 86_400_000) return reply(400, "Veuillez patienter quelques secondes ou recharger le formulaire.");
    if (required.some(key => !fields[key]) || !/^[0-9]{5}$/.test(fields.postalCode)
      || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(fields.email) || /[\r\n]/.test(fields.email)
      || !/^[+\d\s().-]{8,25}$/.test(fields.phone) || fields.description.length < 20
      || !requestTypes.some(value => value === fields.requestType) || !services.some(value => value === fields.service) || !supports.some(value => value === fields.support)) return reply(400, "Vérifiez les champs obligatoires, l’e-mail, le téléphone et la description (20 caractères minimum).");
    const photos = form.getAll("photos").filter(value => typeof value !== "string" && value.size > 0);
    if (form.getAll("photos").some(value => typeof value === "string") || photos.length > contactLimits.maxPhotos) return reply(400, "Joignez au maximum trois photos.");
    const attachments: { filename: string; content: string }[] = [];
    for (const photo of photos) {
      if (typeof photo === "string") return reply(400, "Fichier invalide.");
      if (photo.size > contactLimits.maxFileBytes) return reply(413, "Chaque photo doit peser au maximum 750 ko.");
      const bytes = Buffer.from(await photo.arrayBuffer());
      const extension = bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) ? "jpg"
        : bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? "png"
        : bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP" ? "webp" : null;
      const mime = extension === "jpg" ? "image/jpeg" : `image/${extension}`;
      if (!extension || photo.type !== mime || !new RegExp(`\\.${extension === "jpg" ? "jpe?g" : extension}$`, "i").test(photo.name)) return reply(400, "Seules les photos JPG, PNG ou WebP correspondant réellement à leur type sont acceptées.");
      attachments.push({ filename: `support-${attachments.length + 1}.${extension}`, content: bytes.toString("base64") });
    }
    if (!contactEmailConfigured()) return reply(503, "L’envoi du formulaire est indisponible. Contactez-nous par téléphone ou par e-mail ; aucune demande n’a été envoyée.");
    const emailKey = createHash("sha256").update(fields.email.toLowerCase()).digest("hex");
    if (limited(emailKey, 3)) return reply(429, "Trop de demandes. Réessayez dans quelques minutes.");
    const text = Object.entries(fields).filter(([key]) => !["website", "startedAt"].includes(key)).map(([key, value]) => `${key} : ${value}`).join("\n\n");
    try { await sendContactMail(text, fields.email, attachments); }
    catch { return reply(502, "La transmission n’a pas pu être confirmée. Évitez les envois répétés et contactez-nous directement."); }
    return reply(200, "Votre demande a été transmise au service de messagerie. Vous pouvez aussi nous joindre directement si nécessaire.");
  } catch { return reply(400, "Le formulaire n’a pas pu être lu. Vérifiez vos fichiers et réessayez."); }
}
