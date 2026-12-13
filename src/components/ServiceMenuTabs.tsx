"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { SERVICE_TABS } from "@/data/kova";
import { BlurReveal } from "./BlurReveal";

const CATEGORY_PHOTOS = [
  "/images/kova-fade.jpg",
  "/images/kova-balayage.jpg",
  "/images/kova-beard.jpg",
  "/images/kova-curls.jpg",
];

// Verbatim Scissor Service Categories (framer-EQKLe in U8td0SxwI):
// - 4 staggered scroll entrances: y: 30px -> 0, 900ms [0.16, 1, 0.3, 1], delays 0 / 80 / 160 / 240ms
// - Closed default: dark title #1f1c19, 56x56px desktop (44x44px mobile) outlined square toggle (border #1f1c19, bg transparent)
// - Closed hover & Open state: title -> #735a45, toggle fills #1f1c19 with #f7f5f0 icon
// - Accordion open/close: 550ms cubic-bezier(0.65, 0, 0.35, 1)
export function ServiceMenuTabs() {
  const [openId, setOpenId] = useState<string>(SERVICE_TABS[0].id);

  return (
    <div
      className="mt-14 divide-y divide-[#c2b8ab] border-t border-b border-[#c2b8ab]"
      data-service-categories="true"
    >
      {SERVICE_TABS.map((cat, idx) => {
        const isOpen = openId === cat.id;
        return (
          <BlurReveal
            key={cat.id}
            variant="slide"
            delayMs={idx * 80}
            distancePx={30}
            durationMs={900}
          >
            <div className="group" data-service-cat={cat.id} data-open={isOpen ? "true" : "false"}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : cat.id)}
                aria-expanded={isOpen}
                aria-label={`Show or hide ${cat.label} details`}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-8 text-left"
              >
                <div className="flex items-start gap-6 sm:gap-8">
                  <span className="w-[28px] shrink-0 pt-2 text-[12px] font-medium text-[#735a45] sm:w-[56px]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-none tracking-[-0.02em] transition-colors duration-[550ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                        isOpen
                          ? "text-[#735a45]"
                          : "text-[#1f1c19] group-hover:text-[#735a45]"
                      }`}
                    >
                      {cat.label}
                    </h3>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] bg-[#f7f5f0] px-3 py-1.5 text-[12px] font-medium text-[#302c28]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[2px] border border-[#1f1c19] transition-colors duration-[550ms] ease-[cubic-bezier(0.65,0,0.35,1)] sm:h-[56px] sm:w-[56px] ${
                    isOpen
                      ? "bg-[#1f1c19] text-[#f7f5f0]"
                      : "bg-transparent text-[#1f1c19] group-hover:bg-[#1f1c19] group-hover:text-[#f7f5f0]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  ) : (
                    <Plus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  )}
                </span>
              </button>

              <div
                data-open={isOpen ? "true" : "false"}
                aria-hidden={!isOpen}
                className="accordion-panel-service"
              >
                <div className="accordion-inner">
                  <div className="grid grid-cols-1 gap-8 pb-12 pl-0 sm:pl-[88px] lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <div className="relative h-[260px] w-full overflow-hidden rounded-[2px] bg-[#d6c8b6] lg:h-[440px]">
                        <img
                          src={CATEGORY_PHOTOS[idx % CATEGORY_PHOTOS.length]}
                          alt={cat.label}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="max-w-[460px] text-[15px] leading-relaxed text-[#6b635b]">
                        {cat.intro}
                      </p>

                      <div className="mt-7 divide-y divide-[#c2b8ab]/70 border-t border-b border-[#c2b8ab]/70">
                        {cat.items.map((item) => (
                          <div
                            key={item.name}
                            className="flex flex-col justify-between gap-1.5 py-5 sm:flex-row sm:items-center sm:gap-6"
                          >
                            <div>
                              <h4 className="font-display text-[20px] font-medium text-[#1f1c19]">
                                {item.name}
                              </h4>
                              <p className="mt-1 text-[13px] text-[#6b635b]">
                                {item.description}
                              </p>
                            </div>
                            <div className="shrink-0 sm:text-right">
                              <p className="text-[17px] font-semibold text-[#1f1c19]">
                                {item.price}
                              </p>
                              <p className="text-[12px] text-[#6b635b]">
                                {item.duration}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7">
                        <Link href="/#booking" className="btn-kova-dark">
                          <span>Book this service</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BlurReveal>
        );
      })}
    </div>
  );
}
