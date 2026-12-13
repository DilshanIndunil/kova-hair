import type { Metadata } from "next";
import React from "react";
import { ServiceMenuTabs } from "@/components/ServiceMenuTabs";
import { BRAND } from "@/data/kova";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: `Transparent, gender-neutral cuts, balayage colour, barbering and scalp care menu at ${BRAND.fullName}.`,
};

export default function ServicesPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova">
        <div className="max-w-[660px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
            Services &amp; Pricing
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]">
            A menu for every head of hair.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6b635b]">
            Every service begins with a ten-minute consultation at the mirror so
            you know the exact time and price before we begin.
          </p>
        </div>
        <ServiceMenuTabs />
      </div>
    </section>
  );
}
