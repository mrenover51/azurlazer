"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./laser-network-background.module.css";
import { LASER_NETWORK_CONFIG as config } from "./laser-network-config";

type Props = {
  children: ReactNode;
  pointCount?: number;
  speed?: number;
  connectionDistance?: number;
  beamWidth?: number;
  intensity?: number;
  color?: string;
  opacity?: number;
  interactionStrength?: number;
  pulseFrequency?: number;
  enabled?: boolean;
};
type Point = { x: number; y: number; vx: number; vy: number; depth: number };
const clamp = (value: number, min: number, max: number) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;

export function LaserNetworkBackground({ children, pointCount = config.pointCount, speed = config.speed, connectionDistance = config.connectionDistance, beamWidth = config.beamWidth, intensity = config.intensity, color = config.color, opacity = config.opacity, interactionStrength = config.interactionStrength, pulseFrequency = config.pulseFrequency, enabled = true }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root || !enabled || paused) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1025px)");
    let width = 0, height = 0, frame = 0, last = 0, elapsed = 0;
    let visible = false;
    let points: Point[] = [];
    const mouse = { x: 0, y: 0, active: false };
    const distance = clamp(connectionDistance, 40, 350);
    const light = clamp(intensity, 0, 1);
    const motion = clamp(speed, 0, 30);
    const interaction = clamp(interactionStrength, 0, 1);
    const frequency = clamp(pulseFrequency, 0, 2);
    const canRun = () => visible && !document.hidden && !reduced.matches;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const mobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = Math.min(1, width * height / 1100000);
      const requested = Math.round(clamp(pointCount, 0, 80));
      const minimum = mobile ? config.mobileMinimumPoints : config.desktopMinimumPoints;
      const count = Math.min(requested, Math.max(minimum, Math.round(requested * density * (mobile ? config.mobileDensity : width <= 1024 ? config.tabletDensity : 1))));
      points = Array.from({ length: count }, (_, index) => {
        const angle = Math.random() * Math.PI * 2;
        // Seed a few distributed anchors so a sparse mobile network is visible immediately.
        const anchor = index < config.longBeamCount * 2;
        const x = anchor ? (index < config.longBeamCount ? .08 : .68) * width : Math.random() * width;
        const y = anchor ? (.18 + (index % config.longBeamCount) * .28 + (index >= config.longBeamCount ? .12 : 0)) * height : Math.random() * height;
        return { x, y, vx: Math.cos(angle), vy: Math.sin(angle), depth: .45 + Math.random() * .55 };
      });
      mouse.active = false;
    }

    function draw(now: number) {
      frame = 0;
      if (!canRun()) return;
      // Cap drawing at 30 fps; no React updates in the render loop.
      if (last && now - last < 1000 / 30) { frame = requestAnimationFrame(draw); return; }
      const dt = last ? Math.min((now - last) / 1000, .08) : 0;
      last = now;
      elapsed += dt;
      ctx!.clearRect(0, 0, width, height);
      ctx!.strokeStyle = color;
      ctx!.fillStyle = color;
      ctx!.lineWidth = clamp(beamWidth, .3, 2);
      const reach = Math.min(distance, width < 768 ? config.mobileConnectionDistance : distance);
      const pulseLimit = width < 768 ? config.mobilePulseLimit : config.desktopPulseLimit;
      let pulses = 0;
      for (const point of points) {
        point.x += point.vx * motion * point.depth * dt;
        point.y += point.vy * motion * point.depth * dt;
        if (mouse.active) {
          const dx = mouse.x - point.x, dy = mouse.y - point.y;
          const length = Math.hypot(dx, dy);
          if (length < reach) { point.x += dx * interaction * dt; point.y += dy * interaction * dt; }
        }
        // Reflect at the viewport edge, avoiding jumps across the network.
        if (point.x < 0 || point.x > width) { point.vx *= -1; point.x = clamp(point.x, 0, width); }
        if (point.y < 0 || point.y > height) { point.vy *= -1; point.y = clamp(point.y, 0, height); }
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        let links = 0;
        for (let j = i + 1; j < points.length && links < 4; j++) {
          const b = points[j];
          const length = Math.hypot(a.x - b.x, a.y - b.y);
          const longBeam = i < config.longBeamCount && j === i + config.longBeamCount;
          const linkReach = longBeam ? Math.max(reach, width * config.longBeamScreenRatio) : reach;
          if (length >= linkReach) continue;
          links++;
          const fade = 1 - length / linkReach;
          const glow = Math.min(1, light * config.brightnessGain * fade * (.65 + .08 * Math.sin(elapsed * .5 + i)));
          ctx!.strokeStyle = color;
          // A broad low-opacity pass provides a halo without expensive shadow blur.
          ctx!.globalAlpha = glow * .13;
          ctx!.lineWidth = clamp(beamWidth, .3, 2) * 3.5;
          ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
          ctx!.globalAlpha = glow;
          ctx!.lineWidth = clamp(beamWidth, .3, 2);
          ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
          const phase = (elapsed * frequency + (i * 13 + j * 7) * .037) % 1;
          if (frequency > 0 && phase < .3 && pulses < pulseLimit) {
            pulses++;
            const t = phase / .3;
            const tail = Math.max(0, t - .09);
            ctx!.globalAlpha = Math.min(1, glow * 1.6) * Math.sin(t * Math.PI);
            ctx!.strokeStyle = config.cyanColor;
            ctx!.lineWidth = Math.max(2, beamWidth * 1.8);
            ctx!.beginPath(); ctx!.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail); ctx!.lineTo(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t); ctx!.stroke();
            ctx!.lineWidth = clamp(beamWidth, .3, 2);
            ctx!.strokeStyle = color;
          }
        }
        if (mouse.active) {
          const length = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (length < reach) {
            ctx!.globalAlpha = light * (1 - length / reach) ** 2 * interaction;
            ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(mouse.x, mouse.y); ctx!.stroke();
          }
        }
        // Layered halos keep the technical square cores, without star-like flares.
        ctx!.fillStyle = color;
        ctx!.globalAlpha = light * .12 * a.depth;
        ctx!.beginPath(); ctx!.arc(a.x, a.y, 9 * a.depth, 0, Math.PI * 2); ctx!.fill();
        ctx!.globalAlpha = light * .3 * a.depth;
        ctx!.beginPath(); ctx!.arc(a.x, a.y, 4 * a.depth, 0, Math.PI * 2); ctx!.fill();
        ctx!.fillStyle = config.cyanColor;
        ctx!.globalAlpha = Math.min(1, light * config.brightnessGain * a.depth);
        ctx!.fillRect(a.x - 1, a.y - 1, 2, 2);
      }
      ctx!.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (canRun()) frame = requestAnimationFrame(draw);
      else if (reduced.matches) ctx!.clearRect(0, 0, width, height);
    }
    function move(event: PointerEvent) {
      mouse.active = pointer.matches && event.pointerType === "mouse";
      mouse.x = event.clientX; mouse.y = event.clientY;
    }
    function leave() { mouse.active = false; }
    function onResize() { resize(); sync(); }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    resize();
    observer.observe(root);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      ctx.clearRect(0, 0, width, height);
    };
  }, [enabled, paused, pointCount, speed, connectionDistance, beamWidth, intensity, color, interactionStrength, pulseFrequency]);

  return <div ref={rootRef} className={styles.root}>
    <canvas ref={canvasRef} className={styles.canvas} style={{ opacity: clamp(opacity, 0, 1) }} aria-hidden="true" />
    <div className={styles.content}>{children}
      {enabled && <div className={`shell ${styles.controls}`}><button type="button" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? "Activer le réseau laser" : "Désactiver le réseau laser"}</button></div>}
    </div>
  </div>;
}
