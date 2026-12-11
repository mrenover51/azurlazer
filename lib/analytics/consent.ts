export const CONSENT_KEY = "azur-laser-consent-v1";
export const CONSENT_EVENT = "azur-laser:consent-change";
export const SETTINGS_EVENT = "azur-laser:cookie-settings";
export const CLARITY_PROJECT_ID = "zrkywsv07n";
export type ConsentChoice = { version: 1; analytics: boolean; decidedAt: number; expiresAt: number };

export function newConsent(analytics: boolean, now = Date.now()): ConsentChoice {
  const date = new Date(now);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + 6);
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate();
  date.setUTCDate(Math.min(day, lastDay));
  return { version: 1, analytics, decidedAt: now, expiresAt: date.getTime() };
}
export function parseConsent(raw: string | null, now = Date.now()): ConsentChoice | null {
  try {
    const value = JSON.parse(raw ?? "null");
    if (!value || value.version !== 1 || typeof value.analytics !== "boolean"
      || !Number.isFinite(value.decidedAt) || !Number.isFinite(value.expiresAt)
      || value.decidedAt > now || value.expiresAt <= now
      || value.expiresAt > newConsent(false, value.decidedAt).expiresAt) return null;
    return value;
  } catch { return null; }
}
export function safeTrackingUrl(url: string, origin: string, allowedPaths: readonly string[]) {
  try {
    const parsed = new URL(url, origin);
    return parsed.origin === origin && !parsed.search && !parsed.hash && allowedPaths.includes(parsed.pathname)
      && !["/contact", "/mentions-legales", "/zone-intervention"].includes(parsed.pathname);
  } catch { return false; }
}
export function safeReferrer(referrer: string, origin: string, allowedPaths: readonly string[]) {
  if (!referrer) return true;
  try {
    const parsed = new URL(referrer);
    return !parsed.search && !parsed.hash && (parsed.pathname === "/" || safeTrackingUrl(referrer, origin, allowedPaths));
  } catch { return false; }
}
