"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./laser-animated-background.module.css";

type Props = {
  children: ReactNode;
  className?: string;
  subtle?: boolean;
  enabled?: boolean;
};

export function LaserAnimatedBackground({ children, className = "", subtle = false, enabled = true }: Props) {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element || !enabled || !("IntersectionObserver" in window)) return;
    let visible = false;
    const update = () => { element.dataset.visible = String(visible && !document.hidden); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [enabled]);

  return <section ref={root} className={`${styles.root} ${subtle ? styles.subtle : ""} ${className}`} data-enabled={enabled && !paused}>
    <div className={styles.surface} aria-hidden="true"><div className={styles.scanner} /></div>
    <div className={styles.content}>
      {enabled && <div className={`shell ${styles.controls}`}><button type="button" className={styles.toggle} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? "Activer le fond animé" : "Désactiver le fond animé"}
      </button></div>}
      {children}
    </div>
  </section>;
}
