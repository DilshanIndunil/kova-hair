"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { CLIENT_REVIEWS } from "@/data/kova";
import { MarqueeTicker } from "./MarqueeTicker";

const REVIEW_PHOTOS = [
  "/images/kova-fade.jpg",
  "/images/kova-balayage.jpg",
  "/images/kova-layers.jpg",
  "/images/kova-curls.jpg",
];

// Verbatim Scissor Review Stage + Review Ticker (xTroTV3OJ + _5ml1):
// - Auto-advances every 7000ms across 4 featured reviews with 500ms [0.16, 1, 0.3, 1] crossfade
// - Outline double-quote mark in #92745b
// - 64x64px circular Avatar selectors: 1px #dcd2c4 inactive border + photo opacity 0.5 -> 1 hover;
//   2px #92745b active border + photo opacity 1 (300ms [0.16, 1, 0.3, 1])
// - Full-width Review Ticker below stage: 30px/s -> 40% hover (12px/s), gap 12px,
//   #e5d9ca chips with bronze outline Star + headline + muted short author
export function ReviewsShowcase() {
  const [idx, setIdx] = useState(0);
  const reviews = CLIENT_REVIEWS.slice(0, 4);
  const current = reviews[idx] ?? reviews[0];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % reviews.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reviews.length, idx]);

  return (
    <div data-reviews-showcase="true" data-active-review={idx}>
      {/* Main Review Stage */}
      <div className="container-kova">
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:min-h-[540px]">
            <div>
              {/* Verbatim Scissor outline Quotes icon (#92745b) */}
              <svg
                width="34"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="text-[#92745b]"
              >
                <path
                  d="M3 12.75H9.375V6.375H3V12.75ZM9.375 12.75C9.375 16.2 7.2 18 4.125 18.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.25 12.75H20.625V6.375H14.25V12.75ZM20.625 12.75C20.625 16.2 18.45 18 15.375 18.75"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <figure
                key={`quote-${idx}`}
                style={{
                  animation: "kova-fade-case 500ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <blockquote className="font-display mt-6 text-[clamp(1.65rem,2.9vw,2.45rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[#1f1c19]">
                  {current.quote}
                </blockquote>

                <figcaption className="mt-8">
                  <h3 className="font-display text-[20px] font-medium text-[#1f1c19]">
                    {current.author}
                  </h3>
                  <p className="mt-1 text-[14px] text-[#6b635b]">{current.detail}</p>
                </figcaption>
              </figure>
            </div>

            {/* Verbatim Scissor 64x64px Circular Avatars */}
            <div className="mt-10 flex items-center gap-3.5" data-review-avatars="true">
              {reviews.map((rev, i) => {
                const active = i === idx;
                return (
                  <button
                    key={rev.author}
                    type="button"
                    data-review-avatar={i}
                    aria-label={rev.author}
                    aria-pressed={active}
                    onClick={() => setIdx(i)}
                    className={`group relative flex h-[64px] w-[64px] cursor-pointer items-center justify-center rounded-full p-[4px] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active
                        ? "border-2 border-[#92745b]"
                        : "border border-[#dcd2c4] hover:border-[#92745b]/60"
                    }`}
                  >
                    <span className="block h-full w-full overflow-hidden rounded-full">
                      <img
                        src={REVIEW_PHOTOS[i]}
                        alt={rev.author}
                        className={`h-full w-full rounded-full object-cover object-top transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          active ? "opacity-100" : "opacity-50 group-hover:opacity-100"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#e5d9ca] lg:ml-auto lg:max-w-[490px]">
              {reviews.map((rev, i) => {
                const active = i === idx;
                return (
                  <img
                    key={rev.author}
                    src={REVIEW_PHOTOS[i]}
                    alt={`${rev.author} — ${rev.detail}`}
                    aria-hidden={!active}
                    style={{
                      opacity: active ? 1 : 0,
                      transition: "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Verbatim Scissor Review Ticker (30px/s -> 40% hover = 12px/s, gap 12px, #e5d9ca chips) */}
      <div
        className="mt-20 w-full"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)",
        }}
      >
        <MarqueeTicker
          speed={30}
          hoverRatio={0.4}
          gapPx={12}
          ariaLabel="Client review highlights"
          dataTicker="review-ticker"
        >
          {CLIENT_REVIEWS.map((rev) => (
            <div
              key={rev.author}
              className="inline-flex shrink-0 items-center gap-3 rounded-[2px] bg-[#e5d9ca] px-5 py-3.5 whitespace-nowrap"
            >
              <Star
                className="h-4 w-4 shrink-0 text-[#735a45]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[14px] font-medium text-[#1f1c19]">
                {rev.headline}
              </span>
              <span className="text-[12px] text-[#6b635b]">{rev.shortAuthor}</span>
            </div>
          ))}
        </MarqueeTicker>
      </div>
    </div>
  );
}
