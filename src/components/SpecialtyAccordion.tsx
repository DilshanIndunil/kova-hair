"use client";

import React, { useEffect, useRef, useState } from "react";
import { SPECIALTIES } from "@/data/kova";

// Verbatim Scissor Expanding Panels (function fr in _5ml1):
// - defaultActive: 2 (03 Balayage)
// - Scroll entrance: y: 80px -> 0, opacity: 0 -> 1, duration: 1.1s, stagger: 0.08s, ease: [0.16, 1, 0.3, 1], amount: 0.2, once: true
// - Hover / focus expansion: flexGrow: 2.4 vs 1, duration: 0.7s, ease: [0.16, 1, 0.3, 1]
// - Overlay gradient opacity: 0.75 -> 1 over 0.5s
// - 8x8px bronze accent square before 01..05
// - Vertical rotated title (writing-mode: vertical-rl; rotate(180deg)) on collapsed desktop panels
// - Caption reveals with y: 12px -> 0, opacity: 0 -> 1, duration: 0.5s, delay: 0.15s, ease: [0.16, 1, 0.3, 1]
export function SpecialtyAccordion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(2);
  const [inView, setInView] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      setEntered(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    let timer = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
          // Clear stagger delay after entrance settles so flex-grow hover is instant
          timer = window.setTimeout(() => setEntered(true), 1450);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-expanding-panels="true"
      data-active-panel={activeIdx}
      className="mt-14 flex flex-col gap-[12px] lg:h-[540px] lg:flex-row"
    >
      {SPECIALTIES.map((sp, idx) => {
        const isActive = idx === activeIdx;
        const enterDelay = !entered && inView ? `${idx * 80}ms` : "0ms";
        return (
          <div
            key={sp.num}
            data-panel-index={idx}
            data-panel-active={isActive ? "true" : "false"}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            onClick={() => setActiveIdx(idx)}
            role="button"
            tabIndex={0}
            aria-label={`${sp.title}. ${sp.description}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIdx(idx);
              }
            }}
            style={{
              flexGrow: isActive ? 2.4 : 1,
              opacity: inView ? 1 : 0.001,
              transform: inView ? "translate3d(0, 0, 0)" : "translate3d(0, 80px, 0)",
              transition: [
                "flex-grow 700ms cubic-bezier(0.16, 1, 0.3, 1) 0ms",
                `opacity 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${enterDelay}`,
                `transform 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${enterDelay}`,
              ].join(", "),
              willChange: "flex-grow, opacity, transform",
            }}
            className="relative h-[240px] min-w-0 cursor-pointer overflow-hidden rounded-[2px] bg-[#1f1c19] outline-none focus-visible:ring-2 focus-visible:ring-[#92745b] lg:h-full lg:basis-0"
          >
            <img
              src={sp.image}
              alt={sp.title}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(21, 10, 8, 0.72) 100%)",
                opacity: isActive ? 1 : 0.75,
                transition: "opacity 500ms ease",
              }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Expanded Horizontal Caption (visible on active desktop + all mobile stacked) */}
            <div
              className={`absolute inset-x-0 bottom-0 flex flex-col gap-3 p-[28px] text-[#f5eee6] ${
                isActive ? "pointer-events-auto" : "lg:pointer-events-none lg:hidden"
              }`}
            >
              <span className="inline-flex items-center text-[13px] font-medium leading-none tracking-[0.02em] text-[#f5eee6]">
                <span className="mr-[10px] inline-block h-[8px] w-[8px] shrink-0 bg-[#92745b]" />
                {sp.num}
              </span>
              <h3 className="font-display whitespace-nowrap text-[32px] font-medium leading-none tracking-[-0.03em] text-[#f5eee6] lg:text-[40px]">
                {sp.title}
              </h3>
              <p
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translate3d(0, 0, 0)" : "translate3d(0, 12px, 0)",
                  transition:
                    "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 150ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 150ms",
                }}
                className="max-w-[320px] text-[15px] leading-[1.5] text-[#d6cac0]"
              >
                {sp.description}
              </p>
            </div>

            {/* Collapsed Vertical Rotated Label (Desktop only, verbatim Scissor) */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 hidden flex-col items-start gap-3 p-[28px] text-[#f5eee6] lg:flex ${
                isActive ? "opacity-0" : "opacity-100"
              } transition-opacity duration-300`}
            >
              <span className="inline-flex items-center text-[13px] font-medium leading-none tracking-[0.02em] text-[#f5eee6]">
                <span className="mr-[10px] inline-block h-[8px] w-[8px] shrink-0 bg-[#92745b]" />
                {sp.num}
              </span>
              <span
                className="font-display whitespace-nowrap text-[36px] font-medium leading-none tracking-[-0.03em] text-[#f5eee6] xl:text-[40px]"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                {sp.title}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
