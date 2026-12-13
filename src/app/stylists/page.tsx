import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND, STYLISTS } from "@/data/kova";

export const metadata: Metadata = {
  title: "Stylists",
  description: `Meet the barbers, curl specialists and colour directors at ${BRAND.fullName} in Fitzroy, Melbourne.`,
};

export default function StylistsPage() {
  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova">
        <div className="max-w-[660px]">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
            Meet the team
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]">
            The hands behind the chair.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6b635b]">
            Select any stylist to view their specialties, weekly schedule, and
            book directly with them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STYLISTS.map((st) => (
            <Link
              key={st.slug}
              href={`/stylists/${st.slug}`}
              className="flex flex-col overflow-hidden rounded-[6px] border border-[#c2b8ab]/55 bg-white transition-colors hover:border-[#1f1c19]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#e5d9ca]">
                <img
                  src={st.image}
                  alt={st.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <p className="text-[12px] font-medium text-[#735a45]">{st.role}</p>
                <h2 className="font-display mt-1 text-[20px] font-medium text-[#1f1c19]">
                  {st.name}
                </h2>
                <p className="mt-1 text-[13px] text-[#6b635b]">{st.specialty}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
