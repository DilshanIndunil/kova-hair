"use client";

import React, { useEffect, useRef, useState } from "react";

interface WordBlurHeadingProps {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  trigger?: "mount" | "inView";
  variant?: "hero" | "section";
  accentLastLine?: boolean;
  accentFromWord?: number;
  accentColor?: string;
}

export function WordBlurHeading({
  lines,
  as = "h2",
  className = "",
  trigger = "inView",
  variant = "section",
  accentLastLine = false,
  accentFromWord,
  accentColor = "#735a45",
}: WordBlurHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    if (trigger === "mount") {
      const id = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  const stagger = variant === "hero" ? 80 : 70;
  const tokenClass = variant === "hero" ? "kova-word-hero" : "kova-word-section";
  let wordIdx = 0;
  const Tag = as;

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, li) => {
        const isAccentedLine = accentLastLine && li === lines.length - 1;
        return (
          <span
            key={li}
            className="block"
            style={isAccentedLine ? { color: accentColor } : undefined}
            aria-hidden="true"
          >
            {line.split(" ").map((word, wi, arr) => {
              const currentIdx = wordIdx;
              const delay = currentIdx * stagger;
              const isAccentedWord =
                accentFromWord !== undefined && currentIdx >= accentFromWord;
              wordIdx += 1;
              return (
                <span
                  key={wi}
                  className={`${tokenClass} ${active ? "is-visible" : ""}`}
                  style={{
                    color: isAccentedWord ? accentColor : undefined,
                    transitionDelay: active ? `${delay}ms` : "0ms",
                    marginRight: wi < arr.length - 1 ? "0.26em" : "0",
                  }}
                >
                  {word}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
