import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found at KOVA Hair Studio.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova max-w-[560px] text-center">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
          404
        </p>
        <h1 className="font-display mt-3 text-[clamp(2.2rem,5vw,3.4rem)] font-medium text-[#1f1c19]">
          Page not found.
        </h1>
        <p className="mt-4 text-[15px] text-[#6b635b]">
          The page you are looking for does not exist. Return to the studio floor
          to explore services or book a chair.
        </p>
        <div className="mt-7">
          <Link href="/" className="btn-kova-dark">
            Back to KOVA
          </Link>
        </div>
      </div>
    </section>
  );
}
