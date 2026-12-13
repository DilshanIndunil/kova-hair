import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { STYLISTS } from "@/data/kova";
import { BookingForm } from "@/components/BookingForm";

export function generateStaticParams() {
  return STYLISTS.map((st) => ({ slug: st.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const st = STYLISTS.find((s) => s.slug === slug);
  if (!st) return { title: "Stylist Not Found" };
  return {
    title: `${st.name} — ${st.role}`,
    description: st.bio,
  };
}

export default async function StylistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = STYLISTS.find((s) => s.slug === slug);
  if (!st) notFound();

  return (
    <section className="bg-[#f7f5f0] pb-24 pt-[130px]">
      <div className="container-kova">
        <Link
          href="/stylists"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#6b635b] transition-colors hover:text-[#1f1c19]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Stylists</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] bg-[#e5d9ca]">
              <img
                src={st.image}
                alt={st.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#735a45]">
              {st.role} · {st.experience}
            </p>
            <h1 className="font-display mt-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.08] text-[#1f1c19]">
              {st.name}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#6b635b]">
              {st.bio}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {st.signatureServices.map((svc) => (
                <span
                  key={svc}
                  className="rounded-[4px] bg-[#e5d9ca] px-3 py-1 text-[12px] font-medium text-[#302c28]"
                >
                  {svc}
                </span>
              ))}
            </div>

            <p className="mt-5 text-[14px] text-[#6b635b]">
              <span className="font-medium text-[#1f1c19]">Studio days:</span>{" "}
              {st.availability}
            </p>

            <div className="mt-8">
              <BookingForm defaultStylist={st.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
