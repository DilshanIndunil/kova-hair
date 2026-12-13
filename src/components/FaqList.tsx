"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { KOVA_FAQS } from "@/data/kova";

export function FaqList() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#dcd2c4] border-t border-b border-[#dcd2c4]">
      {KOVA_FAQS.map((faq, i) => {
        const open = openIdx === i;
        return (
          <div key={faq.question} className="group">
            <button
              type="button"
              onClick={() => setOpenIdx(open ? null : i)}
              aria-expanded={open}
              aria-controls={`kova-faq-${i}`}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left text-[17px] font-medium text-[#302c28] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:text-[#735a45] sm:text-[18px]"
            >
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className={`inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-[#302c28] transition-colors duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                  open
                    ? "bg-[#302c28] text-[#f7f5f0]"
                    : "bg-transparent text-[#302c28] group-hover:bg-[#302c28] group-hover:text-[#f7f5f0]"
                }`}
              >
                {open ? (
                  <Minus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                ) : (
                  <Plus className="h-[18px] w-[18px]" strokeWidth={1.5} />
                )}
              </span>
            </button>
            <div
              id={`kova-faq-${i}`}
              data-open={open ? "true" : "false"}
              aria-hidden={!open}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="max-w-[600px] pb-8 pr-16 text-[15px] leading-relaxed text-[#6b635b]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
