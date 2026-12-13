"use client";

import React, { useEffect, useRef, useState } from "react";

interface BlurRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "hero" | "heading" | "card" | "tag" | "copy" | "slide";
  trigger?: "mount" | "inView";
  delayMs?: number;
  distancePx?: number;
  durationMs?: number;
}

// Verbatim Scissor appear presets (cubic-bezier(0.16, 1, 0.3, 1)):
// - tag:   y: 16px, duration: 800ms (gi/hi)
// - copy:  y: 24px, duration: 900ms (si/wi/Ui)
// - card:  y: 40px, duration: 1000ms (xi/Gi/Ui/kn)
// - slide: y: 30px, duration: 900ms (Di/ji/Fi/zi)
// - hero:  blur(10px) y: 50px, duration: 1000ms
// - heading: blur(8px) y: 40px, duration: 900ms
export function BlurReveal({
  children,
  className = "",
  variant = "heading",
  trigger = "inView",
  delayMs = 0,
  distancePx,
  durationMs,
}: BlurRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    if (trigger === "mount") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  if (variant === "hero" || variant === "heading") {
    const variantClass = variant === "hero" ? "kova-blur-hero" : "kova-blur-heading";
    return (
      <div
        ref={ref}
        style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
        className={`${variantClass} ${visible ? "is-visible" : ""} ${className}`}
      >
        {children}
      </div>
    );
  }

  const defaultDist =
    variant === "tag" ? 16 : variant === "copy" ? 24 : variant === "slide" ? 30 : 40;
  const defaultDur =
    variant === "tag" ? 800 : variant === "copy" || variant === "slide" ? 900 : 1000;
  const dist = distancePx ?? defaultDist;
  const dur = durationMs ?? defaultDur;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0.001,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${dist}px, 0)`,
        transition: `opacity ${dur}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${dur}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        transitionDelay: visible ? `${delayMs}ms` : "0ms",
        willChange: "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
