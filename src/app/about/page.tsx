import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, WHY_KOVA } from "@/data/kova";

export const metadata: Metadata = {
  title: "About",
  description: `Our philosophy, open-floor craft, and gender-neutral pricing at ${BRAND.fullName} in Fitzroy, Melbourne.`,
};

export default function AboutPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova">
        <div className="max-w-[700px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
            About KOVA
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]">
            One open floor. One standard of craft.
          </h1>
          <p className="mt-5 text-[16px] leading-relaxed text-[#6b635b]">
            Founded on Gertrude Street in Fitzroy, {BRAND.fullName} brings
            precision barbers, curl specialists, and low-tox colourists under
            one sunlit plaster roof. Every appointment is priced strictly by
            time and craft — never by gender.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {WHY_KOVA.map((item) => (
            <article
              key={item.step}
              className="rounded-[6px] border border-[#c2b8ab]/55 bg-white p-7"
            >
              <span className="text-[12px] font-medium text-[#735a45]">
                {item.step}
              </span>
              <h2 className="font-display mt-3 text-[22px] font-medium text-[#1f1c19]">
                {item.title}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#6b635b]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/#booking" className="btn-kova-dark">
            <span>Book a chair</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
