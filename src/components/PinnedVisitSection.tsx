"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VISIT_STEPS } from "@/data/kova";
import { WordBlurHeading } from "./WordBlurHeading";
import { BlurReveal } from "./BlurReveal";

const VISIT_PHOTOS = [
  "/images/stylist-mei.jpg",
  "/images/kova-layers.jpg",
  "/images/kova-fade.jpg",
  "/images/hero-desktop.jpg",
];

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function PinnedVisitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1200px)");
    const rmq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setIsDesktop(mq.matches && !rmq.matches);
    sync();
    mq.addEventListener("change", sync);
    rmq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      rmq.removeEventListener("change", sync);
    };
  }, []);

  // Exact Scissor U8td0SxwI function We(e) Pinned Stage spring physics:
  // Desktop (>=1200px): 5 scroll bands × 40vh = 200vh extra scroll runway.
  // For step e in [0,1,2,3]:
  //   band = vh * 0.4
  //   threshold = section.bottom - (5 - e) * band
  //   raw = clamp((vh - threshold) / band, 0, 1)
  //   spring { stiffness: 229, damping: 60, mass: 1 } -> y = (1 - s) * 800, opacity = s
  useEffect(() => {
    if (!isDesktop) {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = "";
        el.style.opacity = "1";
      });
      return;
    }

    const count = VISIT_STEPS.length;
    const states = Array.from({ length: count }, () => ({ val: 0, vel: 0, target: 0 }));
    const stiffness = 229;
    const damping = 60;
    const mass = 1;
    let rafId = 0;
    let lastTime = performance.now();

    const computeTargets = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const vh = window.innerHeight || 900;
      const band = vh * 0.4;
      const bottom = sec.getBoundingClientRect().bottom;
      for (let i = 0; i < count; i++) {
        const threshold = bottom - (5 - i) * band;
        states[i].target = clamp((vh - threshold) / band, 0, 1);
      }
    };

    const applyDOM = () => {
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const s = clamp(states[i].val, 0, 1);
        const y = (1 - s) * 800;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        el.style.opacity = s.toFixed(4);
      }
    };

    // Snap immediately on mount / resize
    computeTargets();
    for (let i = 0; i < count; i++) {
      states[i].val = states[i].target;
      states[i].vel = 0;
    }
    applyDOM();

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      let moving = false;

      for (let i = 0; i < count; i++) {
        const st = states[i];
        const force = -stiffness * (st.val - st.target) - damping * st.vel;
        st.vel += (force / mass) * dt;
        st.val += st.vel * dt;
        if (Math.abs(st.val - st.target) > 0.0005 || Math.abs(st.vel) > 0.0005) {
          moving = true;
        } else {
          st.val = st.target;
          st.vel = 0;
        }
      }

      applyDOM();
      if (moving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      computeTargets();
      if (!rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isDesktop]);

  return (
    <section
      ref={sectionRef}
      id="your-visit"
      aria-label="Your visit"
      data-pinned-visit="true"
      className="relative bg-[#1f1c19] text-[#f7f5f0]"
    >
      {/* Sticky Pinned Stage (100vh on >=1200px) */}
      <div className="py-20 sm:py-28 xl:sticky xl:top-0 xl:z-10 xl:flex xl:min-h-screen xl:flex-col xl:justify-center xl:py-[72px]">
        <div className="container-kova">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BlurReveal variant="tag">
                <div className="inline-flex items-center gap-2.5 rounded-[3px] bg-white/10 px-2.5 py-1 text-[12px] font-medium text-white">
                  <span className="rounded-[2px] bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#1f1c19]">
                    07
                  </span>
                  <span>Your visit</span>
                </div>
              </BlurReveal>
              <WordBlurHeading
                lines={["From first hello to the", "final mirror."]}
                accentLastLine
                accentColor="#c9a98a"
                className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white"
              />
            </div>
            <BlurReveal variant="copy" delayMs={150} durationMs={1000} className="lg:col-span-5">
              <p className="text-[15px] leading-relaxed text-white/75">
                Four simple steps, no rush and no surprises. Here is how every
                visit to KOVA works.
              </p>
              <div className="mt-5">
                <Link href="/#booking" className="btn-kova-light">
                  <span>Book a chair</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </BlurReveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {VISIT_STEPS.map((st, idx) => (
              <article
                key={st.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-visit-step={idx}
                className="flex flex-col will-change-transform"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#302c28]">
                  <img
                    src={VISIT_PHOTOS[idx % VISIT_PHOTOS.length]}
                    alt={st.title}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Bronze Dot + Connecting Horizontal Line */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#92745b]" />
                  <span className="h-px flex-1 bg-white/15" />
                </div>

                <span className="mt-4 text-[11px] font-medium text-white/60">
                  {st.step}
                </span>
                <h3 className="font-display mt-1 text-[28px] font-medium text-white">
                  {st.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/70">
                  {st.description}
                </p>
                <div className="mt-5">
                  <span className="inline-block rounded-[2px] bg-[#f7f5f0] px-3 py-1.5 text-[12px] font-medium text-[#1f1c19]">
                    {st.time}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Exact Scissor 5 × 40vh scroll spacers on desktop (>=1200px) */}
      <div className="pointer-events-none hidden xl:block" aria-hidden="true">
        <div className="h-[40vh]" />
        <div className="h-[40vh]" />
        <div className="h-[40vh]" />
        <div className="h-[40vh]" />
        <div className="h-[40vh]" />
      </div>
    </section>
  );
}
