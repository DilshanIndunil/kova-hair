"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { TRANSFORMATIONS } from "@/data/kova";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

// Verbatim Scissor Transformations (framer-HUMuw + jt in _5ml1):
// - Underline tabs with superscript 01..03, hover darkens text (#6b635b -> #1f1c19),
//   active adds 2px bottom border #92745b over 300ms [0.16, 1, 0.3, 1].
// - Case transition: 450ms [0.16, 1, 0.3, 1].
// - Before/After Slider: aspect-[5/4] (1.25/1), radius 2px, 2px white divider, 44px circular handle,
//   spring handle physics { stiffness: 500, damping: 60, mass: 1 }, top-left "Before" & top-right "After" badges.
export function BeforeAfterSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [visualSplit, setVisualSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const springRef = useRef({ val: 50, vel: 0, target: 50, raf: 0, lastTime: 0 });

  const item = TRANSFORMATIONS[activeIdx];

  const applyDOM = useCallback((pct: number) => {
    const p = clamp(pct, 0, 100);
    if (clipRef.current) {
      clipRef.current.style.clipPath = `inset(0 ${(100 - p).toFixed(3)}% 0 0)`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.left = `${p.toFixed(3)}%`;
    }
  }, []);

  const kickSpring = useCallback(
    (nextTarget: number) => {
      const s = springRef.current;
      s.target = clamp(nextTarget, 2, 98);
      setVisualSplit(Math.round(s.target));

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        s.val = s.target;
        s.vel = 0;
        applyDOM(s.val);
        return;
      }

      if (s.raf) return;
      s.lastTime = performance.now();

      const step = (now: number) => {
        const dt = Math.min(0.032, Math.max(0.004, (now - s.lastTime) / 1000));
        s.lastTime = now;

        // Exact Scissor spring: stiffness 500, damping 60, mass 1
        const force = -500 * (s.val - s.target) - 60 * s.vel;
        s.vel += force * dt;
        s.val += s.vel * dt;

        applyDOM(s.val);

        if (Math.abs(s.val - s.target) > 0.04 || Math.abs(s.vel) > 0.04) {
          s.raf = window.requestAnimationFrame(step);
        } else {
          s.val = s.target;
          s.vel = 0;
          applyDOM(s.val);
          s.raf = 0;
        }
      };

      s.raf = window.requestAnimationFrame(step);
    },
    [applyDOM]
  );

  useEffect(() => {
    const s = springRef.current;
    applyDOM(s.val);
    return () => {
      if (s.raf) window.cancelAnimationFrame(s.raf);
    };
  }, [applyDOM]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      kickSpring(pct);
    },
    [kickSpring]
  );

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  return (
    <div className="mt-12" data-transformations="true" data-active-case={activeIdx}>
      {/* Editorial Underline Tabs with Superscript 01 / 02 / 03 (exact Scissor frame-09) */}
      <div
        role="tablist"
        aria-label="Transformation cases"
        className="flex items-end gap-8 overflow-x-auto border-b border-[#dcd2c4] sm:gap-10"
      >
        {TRANSFORMATIONS.map((t, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-case-tab={idx}
              onClick={() => {
                setActiveIdx(idx);
                kickSpring(50);
              }}
              className={`relative inline-flex shrink-0 cursor-pointer items-start gap-1.5 pb-4 text-left transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? "text-[#1f1c19]" : "text-[#6b635b] hover:text-[#1f1c19]"
              }`}
            >
              <span className="font-display text-[19px] font-medium tracking-[-0.015em] sm:text-[22px]">
                {t.tabLabel}
              </span>
              <span className="pt-0.5 text-[11px] font-medium text-[#6b635b]">
                0{idx + 1}
              </span>
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#92745b] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ opacity: isActive ? 1 : 0 }}
              />
            </button>
          );
        })}
      </div>

      {/* Case Row: 1.9fr Slider + 1fr Details (exact Scissor gap: 48px) */}
      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div
            ref={stageRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            data-slider-stage="true"
            data-slider-split={visualSplit}
            className="relative aspect-[5/4] w-full cursor-ew-resize touch-none overflow-hidden rounded-[2px] bg-[#e5d9ca] select-none"
          >
            {/* After photo (base layer) */}
            <img
              key={`after-${item.id}`}
              src={item.afterImage}
              alt={`${item.title} — After`}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            />

            {/* Before photo (clipped left layer) */}
            <div
              ref={clipRef}
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            >
              <img
                key={`before-${item.id}`}
                src={item.beforeImage}
                alt={`${item.title} — Before`}
                draggable={false}
                className="h-full w-full object-cover object-top transition-opacity duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>

            {/* 2px White Divider + 44x44px Circular Handle (< >) */}
            <div
              ref={dividerRef}
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] -translate-x-1/2 bg-[#f7f5f0] shadow-[0_0_12px_rgba(0,0,0,0.25)]"
              style={{ left: "50%" }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1f1c19] shadow-[0_6px_20px_rgba(0,0,0,0.22)]">
                <ChevronLeft className="-mr-1 h-4 w-4" strokeWidth={1.8} />
                <ChevronRight className="-ml-1 h-4 w-4" strokeWidth={1.8} />
              </div>
            </div>

            {/* Verbatim Scissor Top-Left "Before" & Top-Right "After" Badges */}
            <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-[8px] bg-black/75 px-4 py-2 text-[14px] font-semibold leading-none text-white">
              Before
            </span>
            <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-[8px] bg-black/75 px-4 py-2 text-[14px] font-semibold leading-none text-white">
              After
            </span>

            {/* Keyboard accessible range slider fallback */}
            <input
              type="range"
              min={5}
              max={95}
              value={visualSplit}
              aria-label="Drag to compare before and after"
              onChange={(e) => kickSpring(Number(e.target.value))}
              className="sr-only"
            />
          </div>
        </div>

        <div
          key={`details-${item.id}`}
          className="lg:col-span-5"
          style={{
            animation: "kova-fade-case 450ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.45rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1f1c19]">
            {item.title}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6b635b]">
            {item.description}
          </p>

          <dl className="mt-8 space-y-5 border-t border-[#dcd2c4] pt-6 text-[15px]">
            <div>
              <dt className="text-[12px] font-medium text-[#6b635b]">Service</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">{item.service}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium text-[#6b635b]">Time in chair</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">{item.time}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium text-[#6b635b]">Stylist</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">{item.stylist}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <Link href="/#booking" className="btn-kova-outline">
              <span>Book this look</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
