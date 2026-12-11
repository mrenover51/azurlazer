"use client";

import { CLARITY_PROJECT_ID, CONSENT_KEY, parseConsent, safeReferrer, safeTrackingUrl, type ConsentChoice } from "./consent";

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };
declare global { interface Window { clarity?: Clarity } }
const TAG_ID = "azur-laser-clarity-tag";

export function clearClarityCookies() {
  const names = new Set(["_clck", "_clsk"]);
  document.cookie.split(";").forEach(part => { const name = part.split("=")[0].trim(); if (/^_cl(?:ck|sk)(?:_|$)/.test(name)) names.add(name); });
  const hostParts = window.location.hostname.split(".");
  const domains = ["", ...hostParts.map((_, index) => hostParts.slice(index).join(".")).filter(domain => domain.includes("."))];
  const parts = window.location.pathname.split("/");
  const paths = new Set(["/", ...parts.map((_, index) => parts.slice(0, index + 1).join("/") || "/")]);
  for (const name of names) for (const domain of domains) for (const path of paths) {
    document.cookie = `${name}=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path};${domain ? ` domain=${domain};` : ""} SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  }
}

export function createClarityController(origin: string, allowedPaths: readonly string[]) {
  let requested = false;
  let terminated = false;
  let navigating = false;
  const safe = (url = window.location.href) => safeTrackingUrl(url, origin, allowedPaths);
  const consentValid = () => {
    try { return parseConsent(localStorage.getItem(CONSENT_KEY))?.analytics === true; } catch { return false; }
  };
  function stop() {
    if (requested) {
      terminated = true;
      window.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      window.clarity?.("stop");
      document.getElementById(TAG_ID)?.remove();
    }
    clearClarityCookies();
    return requested;
  }
  function leave(url: string) {
    if (navigating) return;
    navigating = true;
    stop();
    window.location.assign(url);
  }
  // Installés avant Clarity : une navigation sensible est arrêtée avant son traitement.
  for (const method of ["pushState", "replaceState"] as const) {
    const original = window.history[method];
    window.history[method] = function(data: unknown, unused: string, url?: string | URL | null) {
      if (requested && !terminated && url != null && (!safe(new URL(url, window.location.href).href) || !consentValid())) {
        leave(new URL(url, window.location.href).href);
        return;
      }
      return original.call(this, data, unused, url);
    };
  }
  document.addEventListener("click", event => {
    if (!requested || terminated || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const anchor = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!anchor || anchor.target && anchor.target !== "_self" || anchor.hasAttribute("download")) return;
    const target = new URL(anchor.href, window.location.href);
    if (target.origin === window.location.origin && (!safe(target.href) || !consentValid())) {
      event.preventDefault(); event.stopImmediatePropagation(); leave(target.href);
    }
  }, true);
  window.addEventListener("popstate", () => { if (requested && !terminated && (!safe() || !consentValid())) leave(window.location.href); }, true);
  // Retour depuis le cache de navigation : recontrôler le choix, sans réactiver une instance arrêtée.
  window.addEventListener("pageshow", () => { if (requested && (terminated || !consentValid() || !safe())) { stop(); window.location.reload(); } });

  function start(choice: ConsentChoice | null) {
    if (!choice?.analytics || !consentValid() || !safe() || !safeReferrer(document.referrer, origin, allowedPaths)) return;
    if (requested || terminated || document.getElementById(TAG_ID)) return;
    requested = true;
    // File de commandes officielle, alimentée AVANT la requête du tag.
    const queue: Clarity = window.clarity ?? Object.assign((...args: unknown[]) => { queue.q!.push(args); }, { q: [] as unknown[][] });
    window.clarity = queue;
    queue("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    // Bootstrap Microsoft officiel, typé ; aucune requête, préconnexion ou précharge avant start().
    (function(c: Window, l: Document, a: "clarity", r: "script", i: string, t?: HTMLScriptElement, y?: HTMLScriptElement) {
      c[a] = c[a] || function(...args: unknown[]) { (c[a]!.q = c[a]!.q || []).push(args); };
      t = l.createElement(r); t.async = true; t.src = "https://www.clarity.ms/tag/" + i;
      t.id = TAG_ID; t.referrerPolicy = "no-referrer";
      y = l.getElementsByTagName(r)[0]; y.parentNode!.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_PROJECT_ID);
  }
  return { start, stop, hasRequested: () => requested };
}
let controller: ReturnType<typeof createClarityController> | undefined;
export function getClarityController(origin: string, allowedPaths: readonly string[]) {
  return controller ??= createClarityController(origin, allowedPaths);
}
