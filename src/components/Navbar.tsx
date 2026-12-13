"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Scissors, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/kova";

export function Navbar() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const isHome = pathname === "/";
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      window.scrollTo(0, 0);
      setOpen(false);
    }
    const y = window.scrollY || 0;
    root.setAttribute("data-nav", y <= 24 ? (isHome ? "hero" : "top") : "solid");
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const isHome = pathname === "/";
    const onScroll = () => {
      const y = window.scrollY || 0;
      root.setAttribute("data-nav", y <= 24 ? (isHome ? "hero" : "top") : "solid");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  return (
    <header className="kova-nav">
      <div className="container-kova flex h-[68px] items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display kova-nav-ink inline-flex items-center gap-2 text-[20px] font-semibold tracking-[0.12em] uppercase"
        >
          <Scissors className="h-4 w-4" strokeWidth={1.75} />
          <span>{BRAND.name}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="kova-nav-ink text-[14px] font-medium"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/#booking" className="kova-nav-cta">
            <span>Book a chair</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="kova-nav-ink inline-flex min-h-[42px] items-center gap-2 px-2 text-[14px] font-medium md:hidden"
        >
          <span>{open ? "Close" : "Menu"}</span>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#c2b8ab]/50 bg-[#f7f5f0] px-5 py-6 text-[#1f1c19] md:hidden">
          <nav className="flex flex-col divide-y divide-[#c2b8ab]/40">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-[16px] font-medium text-[#1f1c19]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5">
            <Link
              href="/#booking"
              onClick={() => setOpen(false)}
              className="btn-kova-dark w-full"
            >
              <span>Book a chair</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
