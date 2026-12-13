"use client";

import React, { useEffect, useRef } from "react";

// Verbatim Scissor rAF ticker engine (Service Ticker: 40px/s -> 50% hover = 20px/s;
// Review Ticker: 30px/s -> 40% hover = 12px/s). Smoothly lerps velocity on hover
// instead of abrupt CSS pause.
export function MarqueeTicker({
  children,
  speed = 40,
  hoverRatio = 0.5,
  gapPx = 0,
  className = "",
  trackClassName = "",
  ariaLabel,
  dataTicker,
}: {
  children: React.ReactNode;
  speed?: number;
  hoverRatio?: number;
  gapPx?: number;
  className?: string;
  trackClassName?: string;
  ariaLabel?: string;
  dataTicker?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let offset = 0;
    let currentSpeed = speed;
    let groupWidth = group.getBoundingClientRect().width + gapPx;
    let rafId = 0;
    let lastTime = performance.now();

    const ro = new ResizeObserver(() => {
      groupWidth = group.getBoundingClientRect().width + gapPx;
    });
    ro.observe(group);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const targetSpeed = hoveredRef.current ? speed * hoverRatio : speed;
      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 8);

      if (groupWidth > 0) {
        offset = (offset + currentSpeed * dt) % groupWidth;
        track.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [speed, hoverRatio, gapPx]);

  return (
    <div
      ref={outerRef}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
      data-ticker={dataTicker}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`overflow-hidden ${className}`}
    >
      <div
        ref={trackRef}
        className={`flex w-max items-center will-change-transform ${trackClassName}`}
        style={gapPx ? { gap: `${gapPx}px` } : undefined}
      >
        <div
          ref={groupRef}
          className="flex shrink-0 items-center"
          style={gapPx ? { gap: `${gapPx}px` } : undefined}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center"
          style={gapPx ? { gap: `${gapPx}px` } : undefined}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center"
          style={gapPx ? { gap: `${gapPx}px` } : undefined}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
