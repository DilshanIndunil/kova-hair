"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { SPECIALTIES, STYLISTS } from "@/data/kova";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function ScrollLookbook() {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [dims, setDims] = useState({ width: 1440, isMobile: false });

  const photos = useMemo(() => {
    const base = [
      ...SPECIALTIES.map((s) => ({
        src: s.image,
        alt: `${s.title} — KOVA Lookbook`,
      })),
      ...STYLISTS.map((st) => ({
        src: st.image,
        alt: `${st.name} signature work — KOVA Lookbook`,
      })),
      {
        src: "/images/hero-desktop.jpg",
        alt: "KOVA Hair Studio floor finish",
      },
    ];
    return base;
  }, []);

  useEffect(() => {
    const sync = () => {
      const w = outerRef.current?.getBoundingClientRect().width || window.innerWidth;
      setDims({ width: w, isMobile: window.innerWidth < 810 });
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  // Exact Scissor Curved Archive props:
  // Desktop: cardWidth 320, cardHeight 440, spacing 290, curve 10, tilt 2.4, scrollLength 300vh
  // Mobile (<810px): cardWidth 180, cardHeight 250, spacing 200, curve 5, tilt 2.4
  const cfg = useMemo(() => {
    const scale = clamp(dims.width / 1440, 0.55, 1.25);
    const cardWidth = (dims.isMobile ? 180 : 320) * scale;
    const cardHeight = (dims.isMobile ? 250 : 440) * scale;
    const spacing = (dims.isMobile ? 200 : 290) * scale;
    const curve = (dims.isMobile ? 5 : 10) * scale;
    const tilt = 2.4;
    return { scale, cardWidth, cardHeight, spacing, curve, tilt };
  }, [dims]);

  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = photos.length;

    const applyPos = (pos: number) => {
      const { spacing, curve, tilt } = cfgRef.current;
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        // Exact Scissor circular wrap & parabolic curve math
        const o = ((((i - pos + count / 2) % count) + count) % count) - count / 2;
        const x = o * spacing;
        const y = Math.min(o * o, 16) * curve;
        const rotate = clamp(o * tilt, -14, 14);
        const cardScale = 1 - Math.min(Math.abs(o) * 0.11, 0.5);
        const opacity = Math.abs(o) > 6 ? 0 : 1;
        const zIndex = 100 - Math.round(Math.abs(o) * 10);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${cardScale.toFixed(4)})`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(zIndex);
      }
    };

    const readTargetPos = () => {
      const outer = outerRef.current;
      if (!outer) return 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const scrollable = Math.max(1, rect.height - vh);
      const progress = clamp(-rect.top / scrollable, 0, 1);
      return progress * Math.max(1, count - 1);
    };

    if (reduced) {
      applyPos(0);
      return;
    }

    // Exact Scissor spring: { stiffness: 160, damping: 32, mass: 0.6 }
    let pos = readTargetPos();
    let target = pos;
    let vel = 0;
    let rafId = 0;
    let lastTime = performance.now();
    const stiffness = 160;
    const damping = 32;
    const mass = 0.6;

    applyPos(pos);

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      const force = -stiffness * (pos - target) - damping * vel;
      vel += (force / mass) * dt;
      pos += vel * dt;

      if (Math.abs(pos - target) < 0.0005 && Math.abs(vel) < 0.0005) {
        pos = target;
        vel = 0;
        applyPos(pos);
        rafId = 0;
        return;
      }

      applyPos(pos);
      rafId = window.requestAnimationFrame(tick);
    };

    const kick = () => {
      target = readTargetPos();
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, [photos.length, cfg]);

  return (
    <div
      ref={outerRef}
      data-curved-archive="true"
      style={{ height: "400vh" }}
      className="relative mt-6 w-full"
    >
      <div
        role="group"
        aria-label="Image archive"
        className="sticky top-0 flex h-screen min-h-[560px] w-full flex-col justify-center overflow-hidden pt-16 pb-10"
      >
        <div
          className="relative w-full flex-1"
          style={{ minHeight: `${Math.round(cfg.cardHeight + 120)}px` }}
        >
          {photos.map((photo, idx) => (
            <figure
              key={`archive-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              data-archive-card={idx}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: `${cfg.cardWidth}px`,
                height: `${cfg.cardHeight}px`,
                marginLeft: `${-cfg.cardWidth / 2}px`,
                marginTop: `${-cfg.cardHeight / 2}px`,
                transformOrigin: "50% 100%",
                backgroundColor: "rgba(14, 14, 14, 0.06)",
                willChange: "transform, opacity",
              }}
              className="overflow-hidden shadow-[0_14px_34px_rgba(31,28,25,0.14)]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                className="block h-full w-full object-cover object-top"
              />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
