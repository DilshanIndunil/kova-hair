"use client";

import React, { useEffect, useMemo, useRef } from "react";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function ScrollRevealText({
  text,
  highlights = "standard, care",
  className = "",
}: {
  text: string;
  highlights?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const highlightSet = useMemo(
    () =>
      new Set(
        highlights
          .split(",")
          .map((w) => w.trim().toLowerCase())
          .filter(Boolean)
      ),
    [highlights]
  );

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      wordRefs.current.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      return;
    }

    // Exact Scissor ScrollRevealText.DLQiJEp4.mjs:
    // start = 85%, end = 40%, dimOpacity = 0.16, per-word linear interpolation over [j/M, (j+1)/M]
    let rafId = 0;
    const dimOpacity = 0.16;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const startY = vh * 0.85;
      const endY = vh * 0.4;
      const totalSpan = Math.max(1, startY - endY + rect.height);
      const progress = clamp((startY - rect.top) / totalSpan, 0, 1);

      const count = Math.max(1, words.length);
      for (let i = 0; i < count; i++) {
        const span = wordRefs.current[i];
        if (!span) continue;
        const wStart = i / count;
        const wEnd = Math.min(1, wStart + 1 / count);
        const local = clamp((progress - wStart) / Math.max(0.0001, wEnd - wStart), 0, 1);
        const opacity = dimOpacity + (1 - dimOpacity) * local;
        span.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [words.length]);

  return (
    <p ref={containerRef} className={className} style={{ textWrap: "balance" }}>
      {words.map((word, idx) => {
        const clean = word.toLowerCase().replace(/[^a-z0-9']/g, "");
        const isHighlight = highlightSet.has(clean);
        return (
          <span
            key={idx}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            style={{
              display: "inline-block",
              opacity: 0.16,
              color: isHighlight ? "#92745b" : "#302c28",
              marginRight: idx < words.length - 1 ? "0.26em" : "0",
              willChange: "opacity",
            }}
          >
            {word}
          </span>
        );
      })}
    </p>
  );
}
