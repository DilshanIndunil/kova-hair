import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/kova";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${BRAND.fullName} in Fitzroy, Melbourne.`,
};

export default function PrivacyPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova max-w-[760px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
          Legal
        </p>
        <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] font-medium text-[#1f1c19]">
          Privacy Policy
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-[#6b635b]">
          {BRAND.fullName} collects only the information needed to confirm your
          booking, record colour formulas, and honour studio consultations. We
          never sell or share client details with third parties. Questions?
          Email{" "}
          <a href={`mailto:${BRAND.email}`} className="text-[#1f1c19] underline">
            {BRAND.email}
          </a>
          .
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-kova-outline">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
