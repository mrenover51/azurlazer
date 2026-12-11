import "server-only";
import { company } from "./company";

export function contactEmailConfigured() {
  return process.env.CONTACT_FORM_ENABLED === "true" && Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL_FROM);
}

export async function sendContactMail(text: string, replyTo: string, attachments: { filename: string; content: string }[]) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_EMAIL_FROM, to: [company.email], reply_to: replyTo, subject: "Nouvelle demande de devis — AZUR LASER", text, attachments }),
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Email provider unavailable");
  const result: unknown = await response.json();
  if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) throw new Error("Email not accepted");
}
