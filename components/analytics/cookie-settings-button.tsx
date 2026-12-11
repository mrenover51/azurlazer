"use client";

import { SETTINGS_EVENT } from "@/lib/analytics/consent";
import styles from "./consent.module.css";

export function CookieSettingsButton() {
  return <button type="button" className={styles.settingsLink} onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>Gestion des cookies</button>;
}
