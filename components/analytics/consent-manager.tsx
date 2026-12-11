"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CONSENT_EVENT, CONSENT_KEY, SETTINGS_EVENT, newConsent, parseConsent } from "@/lib/analytics/consent";
import { getClarityController } from "@/lib/analytics/clarity";
import styles from "./consent.module.css";

function readRaw() { try { return localStorage.getItem(CONSENT_KEY); } catch { return null; } }
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify); window.addEventListener(CONSENT_EVENT, notify);
  return () => { window.removeEventListener("storage", notify); window.removeEventListener(CONSENT_EVENT, notify); };
}
const subscribeHydration = () => () => {};

export function ConsentManager({ origin, allowedPaths }: { origin: string; allowedPaths: readonly string[] }) {
  const pathname = usePathname();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const choice = useMemo(() => parseConsent(raw), [raw]);
  const [opened, setOpened] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const runtime = getClarityController(origin, allowedPaths);
    if (choice?.analytics) runtime.start(choice);
    else if (runtime.hasRequested()) { runtime.stop(); window.location.reload(); }
    else runtime.stop();
  }, [choice, origin, allowedPaths, pathname]);

  useEffect(() => {
    function open() {
      previousFocus.current = document.activeElement as HTMLElement | null;
      setOpened(true); setCustomize(false); setAnalytics(parseConsent(readRaw())?.analytics ?? false);
      requestAnimationFrame(() => heading.current?.focus());
    }
    // Réévaluer l’expiration même dans un onglet laissé ouvert ; ne pas prolonger le choix à chaque visite.
    let timer: ReturnType<typeof setTimeout> | undefined;
    function checkExpiry() {
      clearTimeout(timer);
      const saved = readRaw();
      if (saved && !parseConsent(saved)) {
        try { localStorage.removeItem(CONSENT_KEY); } catch { /* Aucun accord exploitable. */ }
        const runtime = getClarityController(origin, allowedPaths);
        if (runtime.hasRequested()) { runtime.stop(); window.location.reload(); return; }
        window.dispatchEvent(new Event(CONSENT_EVENT));
      }
      const current = parseConsent(readRaw());
      timer = setTimeout(checkExpiry, current ? Math.max(100, Math.min(current.expiresAt - Date.now(), 86_400_000)) : 86_400_000);
    }
    window.addEventListener(SETTINGS_EVENT, open);
    window.addEventListener("focus", checkExpiry);
    checkExpiry();
    return () => { clearTimeout(timer); window.removeEventListener(SETTINGS_EVENT, open); window.removeEventListener("focus", checkExpiry); };
  }, [origin, allowedPaths]);

  function save(enabled: boolean) {
    const runtime = getClarityController(origin, allowedPaths);
    const reload = !enabled && runtime.hasRequested();
    if (!enabled) runtime.stop();
    const serialized = JSON.stringify(newConsent(enabled));
    try {
      localStorage.setItem(CONSENT_KEY, serialized);
      if (readRaw() !== serialized) throw new Error("Storage unavailable");
    } catch {
      runtime.stop();
      setError("Votre choix ne peut pas être mémorisé par ce navigateur. L’analyse reste arrêtée dans cette page. Vérifiez les réglages de stockage avant de réessayer.");
      return;
    }
    setError(""); setOpened(false); setCustomize(false);
    window.dispatchEvent(new Event(CONSENT_EVENT));
    previousFocus.current?.focus();
    if (reload) window.location.reload();
    // Après arrêt définitif de l’instance, un nouvel accord démarre dans un document propre.
    else if (enabled && runtime.hasRequested()) window.location.reload();
  }
  if (!hydrated || choice && !opened && !error) return null;
  return <section className={styles.panel} role="region" aria-labelledby="cookie-consent-title" data-clarity-mask="true">
    <div className={styles.copy}><p className={styles.eyebrow}>AZUR LASER · Vos choix</p><h2 id="cookie-consent-title" ref={heading} tabIndex={-1}>Votre confidentialité, votre choix</h2>
      <p>Avec votre accord, Microsoft Clarity analyse la navigation par des statistiques, cartes de chaleur et enregistrements masqués afin d’améliorer le site. Aucun suivi Clarity ne démarre avant acceptation. Le refus n’empêche pas d’utiliser le site.</p>
      <p>Choix conservé six mois. Vous pouvez le modifier via « Gestion des cookies » dans le footer. <Link href="/politique-cookies">Politique des cookies</Link> · <Link href="/politique-confidentialite">Confidentialité</Link>.</p>
    </div>
    {customize && <fieldset className={styles.categories}><legend>Personnaliser les finalités</legend>
      <label><input type="checkbox" checked disabled /><span><strong>Cookies strictement nécessaires</strong><small>La mémorisation de votre choix est toujours active. Elle ne sert pas au suivi.</small></span></label>
      <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.target.checked)} /><span><strong>Mesure d’audience et analyse comportementale</strong><small>Microsoft Clarity ; masquage du contenu. Facultatif, désactivé sans accord. Aucun consentement publicitaire n’est accordé.</small></span></label>
    </fieldset>}
    {error && <p className={styles.error} role="alert">{error}</p>}
    <div className={styles.buttons}><button type="button" onClick={() => save(true)}>Tout accepter</button><button type="button" onClick={() => save(false)}>Tout refuser</button><button type="button" onClick={() => { setCustomize(true); setAnalytics(choice?.analytics ?? false); }}>Personnaliser</button>{customize && <button type="button" onClick={() => save(analytics)}>Enregistrer mes choix</button>}
      {choice && <button type="button" onClick={() => { setOpened(false); setCustomize(false); previousFocus.current?.focus(); }}>Fermer sans modifier</button>}
    </div>
  </section>;
}
