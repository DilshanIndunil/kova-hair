import React from "react";
import Link from "next/link";
import { ArrowRight, Scissors } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/kova";

export function Footer() {
  return (
    <footer className="bg-[#1f1c19] text-[#f7f5f0]">
      <div className="container-kova py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#e5d9ca]">
              <Scissors className="h-3.5 w-3.5" />
              <span>{BRAND.neighborhood}</span>
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white">
              Ready for your next cut?
            </h2>
            <p className="mt-3 max-w-[440px] text-[15px] text-[#f7f5f0]/75">
              A hair studio in Fitzroy, Melbourne. Cuts, colour and grooming for
              every head of hair.
            </p>
          </div>
          <Link href="/#booking" className="btn-kova-light w-full sm:w-auto">
            <span>Book a chair</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e5d9ca]/70">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="kova-footer-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e5d9ca]/70">
              Visit
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-[#f7f5f0]/80">
              {BRAND.addressFull}
              <br />
              {BRAND.hours}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e5d9ca]/70">
              Contact
            </p>
            <p className="mt-4 space-y-1.5 text-[14px] text-[#f7f5f0]/80">
              <a
                href={BRAND.phoneHref}
                className="kova-footer-link block"
              >
                {BRAND.phone}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="kova-footer-link block"
              >
                {BRAND.email}
              </a>
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#e5d9ca]/70">
              Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/privacy"
                  className="kova-footer-link"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="kova-footer-link"
                >
                  Terms &amp; conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-[12px] text-[#f7f5f0]/55 sm:flex-row">
          <p>{BRAND.copyright}</p>
          <p>Gender-neutral pricing · Open floor</p>
        </div>
      </div>
    </footer>
  );
}
