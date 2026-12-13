import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/kova";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: `Book a chair or contact ${BRAND.fullName} on Gertrude Street, Fitzroy, Melbourne.`,
};

export default function ContactPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
            Contact
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.08] text-[#1f1c19]">
            Book your chair.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6b635b]">
            Send a request and we will confirm within the hour, or call our
            Fitzroy floor directly.
          </p>

          <dl className="mt-8 divide-y divide-[#c2b8ab]/60 border-t border-b border-[#c2b8ab]/60 text-[14px]">
            <div className="py-4">
              <dt className="text-[12px] text-[#6b635b]">Visit us</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">{BRAND.addressFull}</dd>
            </div>
            <div className="py-4">
              <dt className="text-[12px] text-[#6b635b]">Hours</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">{BRAND.hours}</dd>
            </div>
            <div className="py-4">
              <dt className="text-[12px] text-[#6b635b]">Phone</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">
                <a href={BRAND.phoneHref}>{BRAND.phone}</a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-[12px] text-[#6b635b]">Email</dt>
              <dd className="mt-1 font-medium text-[#1f1c19]">
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
