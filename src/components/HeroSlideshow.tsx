"use client";

import React, { useEffect, useState } from "react";

export interface HeroSlide {
  desktopSrc: string;
  mobileSrc?: string;
  alt: string;
  objectPosition?: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    desktopSrc: "/images/hero-desktop.jpg",
    mobileSrc: "/images/hero-mobile.jpg",
    alt: "KOVA Hair Studio Fitzroy Melbourne interior with stylist",
    objectPosition: "center center",
  },
  {
    desktopSrc: "/images/kova-balayage.jpg",
    alt: "Hand-painted dimensional balayage styled at KOVA Hair Studio",
    objectPosition: "center 22%",
  },
  {
    desktopSrc: "/images/kova-layers.jpg",
    alt: "Glossy long layers finished under studio light at KOVA Hair Studio",
    objectPosition: "center 20%",
  },
];

// Verbatim Scissor Hero Slideshow (function br in _5ml1):
// autoplay: true, interval: 5s, fade: 1.4s cubic-bezier(0.65, 0, 0.35, 1),
// continuous slow zoom-out: scale(1.08) -> scale(1.00) over interval + fade (6.4s linear),
// overlayColor: #1f1c19 (left strength 0.92 reach 70%, bottomShade 0.55 reach 45%),
// clickable square dots: 10x10px, gap 6px, inset 32px bottom-right, #f7f5f0 (1 vs 0.35 opacity).
export function HeroSlideshow({
  slides = DEFAULT_SLIDES,
  intervalMs = 5000,
  fadeMs = 1400,
}: {
  slides?: HeroSlide[];
  intervalMs?: number;
  fadeMs?: number;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
      setCycleKey((k) => k + 1);
    }, Math.max(2000, intervalMs));
    return () => window.clearInterval(timer);
  }, [reduced, slides.length, intervalMs, activeIdx]);

  const zoomDurationMs = intervalMs + fadeMs;

  return (
    <div
      className="absolute inset-0 h-full w-full overflow-hidden bg-[#1f1c19]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Studio photos"
      data-hero-slideshow="true"
      data-active-slide={activeIdx}
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIdx;
        return (
          <div
            key={slide.desktopSrc}
            aria-hidden={!isActive}
            data-hero-slide={idx}
            data-active={isActive ? "true" : "false"}
            style={{
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 1 : 0,
              transition: reduced
                ? "none"
                : `opacity ${fadeMs}ms cubic-bezier(0.65, 0, 0.35, 1)`,
            }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <picture className="block h-full w-full">
              {slide.mobileSrc && (
                <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
              )}
              <img
                key={isActive ? `slide-${idx}-${cycleKey}` : `slide-${idx}-idle`}
                src={slide.desktopSrc}
                alt={slide.alt}
                fetchPriority={idx === 0 ? "high" : "auto"}
                style={{
                  objectPosition: slide.objectPosition ?? "center center",
                  animation:
                    !reduced && isActive
                      ? `kova-hero-kenburns ${zoomDurationMs}ms linear forwards`
                      : "none",
                }}
                className="h-full w-full object-cover will-change-transform"
              />
            </picture>
          </div>
        );
      })}

      {/* Exact Scissor dual gradient masks: left shade (0.92, 70%) + bottom shade (0.55, 45%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          backgroundColor: "#1f1c19",
          opacity: 0.92,
          WebkitMaskImage: "linear-gradient(90deg, #000 0%, transparent 70%)",
          maskImage: "linear-gradient(90deg, #000 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          backgroundColor: "#1f1c19",
          opacity: 0.55,
          WebkitMaskImage: "linear-gradient(0deg, #000 0%, transparent 45%)",
          maskImage: "linear-gradient(0deg, #000 0%, transparent 45%)",
        }}
      />

      {/* Exact Scissor clickable square slide dots: 10x10px, gap 6px, bottom/right 32px */}
      {slides.length > 1 && (
        <div
          className="absolute right-6 bottom-6 z-20 flex items-center gap-[6px] sm:right-8 sm:bottom-8"
          data-hero-dots="true"
        >
          {slides.map((_, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Show photo ${idx + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  setActiveIdx(idx);
                  setCycleKey((k) => k + 1);
                }}
                className="flex cursor-pointer items-center justify-center p-[10px] -m-[10px]"
              >
                <span
                  className="block h-[10px] w-[10px] bg-[#f7f5f0] transition-opacity duration-300 ease-out"
                  style={{ opacity: isActive ? 1 : 0.35 }}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
