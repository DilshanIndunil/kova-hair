import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/kova";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Booking and studio terms for ${BRAND.fullName}.`,
};

export default function TermsPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova max-w-[760px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
          Legal
        </p>
        <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] font-medium text-[#1f1c19]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-6 text-[15px] leading-relaxed text-[#6b635b]">
          All services at {BRAND.fullName} are priced transparently by service
          and time, confirmed during your mirror consultation before work
          begins. Free rescheduling or cancellation is available up to 24 hours
          before your appointment.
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
