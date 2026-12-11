"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { contactLimits, requestTypes, services, supports } from "@/lib/contact-rules";

export function ContactForm({ available, phone, phoneHref, email, initial }: { available: boolean; phone: string; phoneHref: string; email: string; initial?: { support: string; service: string; description: string } }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef<number | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || status === "sending") return;
    if (!available) { setMessage("L’envoi est indisponible : contactez-nous directement. Aucune demande n’a été envoyée."); setStatus("error"); return; }
    const data = new FormData(form);
    data.set("startedAt", String(startedAt.current ?? Date.now()));
    const photos = data.getAll("photos").filter((file): file is File => file instanceof File && file.size > 0);
    if (photos.length > contactLimits.maxPhotos || photos.some(file => file.size > contactLimits.maxFileBytes || !["image/jpeg", "image/png", "image/webp"].includes(file.type))) {
      setStatus("error"); setMessage("Joignez au maximum trois photos JPG, PNG ou WebP de 750 ko maximum chacune."); return;
    }
    setStatus("sending"); setMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", body: data, signal: AbortSignal.timeout(25000) });
      const result = await response.json();
      if (!response.ok) { setStatus("error"); setMessage(result.message ?? "La transmission n’a pas pu être confirmée. Contactez-nous directement."); return; }
      setStatus("sent"); setMessage(result.message); form.reset(); startedAt.current = null;
    } catch { setStatus("error"); setMessage("La transmission n’a pas pu être confirmée. Évitez les envois répétés et contactez-nous directement."); }
  }
  return <form data-clarity-mask="true" className="contact-form" action="/api/contact" method="post" encType="multipart/form-data" onSubmit={submit} onFocus={() => { startedAt.current ??= Date.now(); }}>
    {!available && <p className="form-notice" role="status">Le formulaire est actuellement indisponible. Pour votre devis et vos photos, écrivez à <a href={`mailto:${email}`}>{email}</a> ou appelez le <a href={`tel:${phoneHref}`}>{phone}</a>. Aucune demande n’est envoyée par ce formulaire tant que la messagerie n’est pas activée.</p>}
    <p className="form-help">Les champs marqués * sont nécessaires pour étudier votre demande. Les autres sont facultatifs.</p>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Votre site</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
    <div className="form-grid">
      <Field label="Nom *" name="lastName" autoComplete="family-name" required /><Field label="Prénom *" name="firstName" autoComplete="given-name" required />
      <Field label="Entreprise" name="company" autoComplete="organization" /><Field label="Téléphone *" name="phone" type="tel" autoComplete="tel" required />
      <Field label="E-mail *" name="email" type="email" autoComplete="email" required /><Field label="Code postal *" name="postalCode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" required />
      <Field label="Ville *" name="city" autoComplete="address-level2" required />
      <Select label="Type de demande *" name="requestType" values={requestTypes} />
      <Select label="Type de prestation *" name="service" values={services} initial={initial?.service} />
      <Select label="Type de support *" name="support" values={supports} initial={initial?.support} />
      <Field label="Surface approximative" name="surface" />
      <label className="form-full">Description du projet *<textarea name="description" rows={6} required minLength={20} maxLength={5000} defaultValue={initial?.description} placeholder="Que souhaitez-vous décaper ? Que faut-il retirer ? Quelles sont les dimensions ?" /></label>
      <label className="form-full file-field">Photos du support<input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple /><small>3 photos maximum, JPG, PNG ou WebP, 750 ko par photo. Évitez les personnes, documents confidentiels et données de localisation intégrées aux photos.</small></label>
    </div>
    <p className="form-privacy">Les informations recueillies sont utilisées par AZUR LASER pour traiter votre demande et vous recontacter au sujet de votre projet. Pour en savoir plus sur le traitement de vos données et vos droits, consultez notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.</p>
    {message && <p className="form-notice" role={status === "error" ? "alert" : "status"}>{message}</p>}
    <button className="primary-button" type="submit" disabled={!available || status === "sending"}>{status === "sending" ? "Transmission…" : available ? "Parler de mon projet →" : "Envoi momentanément indisponible"}</button>
  </form>;
}
function Select({ label, name, values, initial }: { label: string; name: string; values: readonly string[]; initial?: string }) {
  return <label>{label}<select name={name} required defaultValue={initial && values.includes(initial) ? initial : ""}><option value="" disabled>Sélectionnez</option>{values.map(value => <option key={value}>{value}</option>)}</select></label>;
}
function Field({ label, name, type = "text", required, ...props }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string; inputMode?: "numeric"; pattern?: string }) {
  return <label>{label}<input name={name} type={type} required={required} maxLength={254} {...props} /></label>;
}
