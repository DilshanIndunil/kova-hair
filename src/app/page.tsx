import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import {
  BRAND,
  HERO_MARQUEE,
  STYLISTS,
  WHY_KOVA,
} from "@/data/kova";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { SpecialtyAccordion } from "@/components/SpecialtyAccordion";
import { ServiceMenuTabs } from "@/components/ServiceMenuTabs";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ReviewsShowcase } from "@/components/ReviewsShowcase";
import { FaqList } from "@/components/FaqList";
import { BookingForm } from "@/components/BookingForm";
import { BlurReveal } from "@/components/BlurReveal";
import { WordBlurHeading } from "@/components/WordBlurHeading";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { ScrollLookbook } from "@/components/ScrollLookbook";
import { PinnedVisitSection } from "@/components/PinnedVisitSection";

const WHY_PHOTOS = [
  "/images/hero-desktop.jpg",
  "/images/kova-curls.jpg",
  "/images/kova-balayage.jpg",
  "/images/kova-layers.jpg",
];

function SectionTag({
  num,
  label,
  dark = false,
}: {
  num: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-[2px] px-2.5 py-1 text-[12px] font-medium ${
        dark
          ? "bg-white/10 text-white"
          : "bg-[#e5d9ca] text-[#302c28]"
      }`}
    >
      <span
        className={`rounded-[2px] px-1.5 py-0.5 text-[11px] font-semibold ${
          dark ? "bg-white text-[#1f1c19]" : "bg-[#1f1c19] text-white"
        }`}
      >
        {num}
      </span>
      <span>{label}</span>
    </div>
  );
}

function ScissorAsterisk() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-white/80"
    >
      <path
        d="M8 1.5V14.5M1.5 8H14.5M3.4 3.4L12.6 12.6M12.6 3.4L3.4 12.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const colAStylists = STYLISTS.filter((_, i) => i % 2 === 0);
  const colBStylists = STYLISTS.filter((_, i) => i % 2 === 1);

  return (
    <>
      {/* 01 — FRAMED FULL-BLEED HERO WITH VERBATIM SCISSOR KEN-BURNS SLIDESHOW & 5-STAGE STAGGER */}
      <section className="bg-[#f7f5f0] p-2.5 sm:p-4">
        <div className="relative flex min-h-[700px] w-full flex-col justify-between overflow-hidden rounded-[6px] bg-[#1f1c19] px-6 pb-8 pt-[124px] sm:min-h-[780px] sm:px-10 sm:pb-10 lg:min-h-[840px] lg:px-14">
          <HeroSlideshow />

          <div className="relative z-10 max-w-[620px] text-white">
            {/* Stage 1: Tag (delay 100ms, 900ms, y: 16 -> 0) */}
            <BlurReveal
              trigger="mount"
              variant="tag"
              delayMs={100}
              distancePx={16}
              durationMs={900}
            >
              <div className="inline-flex items-center gap-2 rounded-[2px] bg-[#1f1c19]/55 px-2.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
                <span className="rounded-[2px] bg-white px-1.5 py-0.5 text-[11px] font-semibold text-[#1f1c19]">
                  01
                </span>
                <span>Hair studio, {BRAND.city}</span>
              </div>
            </BlurReveal>

            {/* Stage 2: Headline (per-word blur(10px) y: 50 -> 0, 80ms stagger, 1000ms) */}
            <WordBlurHeading
              as="h1"
              trigger="mount"
              variant="hero"
              lines={["The art of", "great hair."]}
              className="font-display mt-6 text-[clamp(2.75rem,6.4vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.03em] text-white"
            />

            {/* Stage 3: Intro (delay 550ms, 900ms, y: 24 -> 0) */}
            <BlurReveal
              trigger="mount"
              variant="copy"
              delayMs={550}
              distancePx={24}
              durationMs={900}
            >
              <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-white/85 sm:text-[16px]">
                Cuts, colour and grooming for every head of hair. Tailored to your
                texture, your lifestyle and the look you actually want.
              </p>
            </BlurReveal>

            {/* Stage 4: Buttons (delay 700ms, 900ms, y: 24 -> 0) */}
            <BlurReveal
              trigger="mount"
              variant="copy"
              delayMs={700}
              distancePx={24}
              durationMs={900}
            >
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/#booking" className="btn-kova-light w-full sm:w-auto">
                  <span>Book a chair</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/services" className="btn-kova-ghost w-full sm:w-auto">
                  <span>Explore services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </BlurReveal>
          </div>

          {/* Stage 5: Bottom-left Floating Feature Card (delay 900ms, 900ms, y: 24 -> 0, hover border -> #92745b) */}
          <BlurReveal
            trigger="mount"
            variant="copy"
            delayMs={900}
            distancePx={24}
            durationMs={900}
            className="relative z-10 mt-10"
          >
            <Link
              href="/#booking"
              data-feature-card="true"
              className="kova-feature-card group inline-flex w-full max-w-[400px] items-center gap-5 rounded-[2px] p-3 pr-6 text-white"
            >
              <img
                src="/images/kova-fade.jpg"
                alt="Skin fade and beard"
                className="h-[88px] w-[88px] shrink-0 rounded-[2px] object-cover object-top sm:h-[96px] sm:w-[96px]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12px] text-[#e5d9ca]">Most booked this week</p>
                <p className="font-display mt-1 text-[20px] font-medium leading-tight text-[#f7f5f0]">
                  Skin fade and beard
                </p>
                <p className="mt-1 text-[13px] text-[#c2b8ab]">
                  45 min, from $55
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#f7f5f0] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </BlurReveal>
        </div>
      </section>

      {/* WARM BRONZE SERVICE TICKER (40px/s -> 50% hover slowdown via rAF, exact Scissor frame-02) */}
      <div className="bg-[#92745b] py-4 text-white">
        <MarqueeTicker
          speed={40}
          hoverRatio={0.5}
          ariaLabel="Studio services ticker"
          dataTicker="service-ticker"
          trackClassName="font-display text-[17px] font-medium tracking-[-0.01em] text-white"
        >
          {HERO_MARQUEE.map((item) => (
            <span
              key={item}
              className="inline-flex shrink-0 items-center whitespace-nowrap"
            >
              <span className="px-6">{item}</span>
              <ScissorAsterisk />
            </span>
          ))}
        </MarqueeTicker>
      </div>

      {/* 02 — THE STUDIO + 5-PANEL EXPANDING HORIZONTAL ACCORDION */}
      <section id="studio" className="bg-[#f7f5f0] py-20 sm:py-28">
        <div className="container-kova">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BlurReveal variant="tag">
                <SectionTag num="02" label="The studio" />
              </BlurReveal>
              <ScrollRevealText
                text="Fades and finger waves, beards and balayage. One studio, one standard, and every head of hair treated with the same care."
                className="font-display mt-6 text-[clamp(1.85rem,3.1vw,2.65rem)] font-medium leading-[1.18] tracking-[-0.02em]"
              />
            </div>

            <BlurReveal
              variant="copy"
              delayMs={100}
              durationMs={900}
              className="lg:col-span-5 lg:pt-8"
            >
              <div className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6b635b]">
                <span className="inline-flex gap-0.5 text-[#735a45]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="ml-1">
                  {BRAND.rating} from {BRAND.reviewCount} Google reviews
                </span>
              </div>
              <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-[#6b635b]">
                Twelve stylists, one open floor. Every visit starts with a real
                consultation at the mirror, so you know the plan and the price
                before we begin.
              </p>
              <div className="mt-6">
                <Link href="/#booking" className="btn-kova-outline">
                  <span>Book a consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </BlurReveal>
          </div>

          <SpecialtyAccordion />
        </div>
      </section>

      {/* 03 — SERVICE MENU EXPANDABLE PHOTO ACCORDION (#e5d9ca) */}
      <section id="services" className="bg-[#e5d9ca] py-20 sm:py-28">
        <div className="container-kova">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BlurReveal variant="tag">
                <div className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#f7f5f0] px-2.5 py-1 text-[12px] font-medium text-[#302c28]">
                  <span className="rounded-[2px] bg-[#1f1c19] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    03
                  </span>
                  <span>Service menu</span>
                </div>
              </BlurReveal>
              <WordBlurHeading
                lines={["One menu for", "every head of hair."]}
                accentLastLine
                accentColor="#735a45"
                className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]"
              />
            </div>
            <BlurReveal
              variant="copy"
              delayMs={150}
              durationMs={900}
              className="lg:col-span-5"
            >
              <p className="text-[15px] leading-relaxed text-[#6b635b]">
                Prices start from the time your service takes. Your stylist
                confirms the final price at consultation, before a single snip.
              </p>
            </BlurReveal>
          </div>

          <ServiceMenuTabs />
        </div>
      </section>

      {/* 04 — WHY KOVA (DARK CHARCOAL + STICKY STACKED 480px PHOTO CARDS) */}
      <section className="bg-[#1f1c19] py-20 text-[#f7f5f0] sm:py-28">
        <div className="container-kova">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BlurReveal variant="tag">
                <SectionTag num="04" label="Why KOVA" dark />
              </BlurReveal>
              <WordBlurHeading
                lines={["Four reasons people stay."]}
                accentFromWord={3}
                accentColor="#c5a487"
                className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white"
              />
            </div>
            <BlurReveal
              variant="copy"
              delayMs={150}
              durationMs={1000}
              className="lg:col-span-5"
            >
              <p className="text-[15px] leading-relaxed text-white/75">
                Clients come for one great cut and stay for years. Here is what
                makes a chair at KOVA different.
              </p>
              <div className="mt-5">
                <Link href="/#booking" className="btn-kova-light">
                  <span>Book a chair</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </BlurReveal>
          </div>

          {/* Exact Scissor sticky stack: height 480px, gap 32px, tops 124 / 152 / 180 / 208px */}
          <div className="mt-14 space-y-8">
            {WHY_KOVA.map((card, idx) => (
              <article
                key={card.step}
                style={{ top: `${124 + idx * 28}px` }}
                className="grid grid-cols-1 overflow-hidden rounded-[2px] bg-[#f7f5f0] p-3 text-[#1f1c19] shadow-[0_18px_42px_rgba(0,0,0,0.28)] sm:p-4 lg:sticky lg:h-[480px] lg:grid-cols-12 lg:gap-10"
              >
                <div className="order-2 flex flex-col justify-between p-5 sm:p-6 lg:order-1 lg:col-span-5">
                  <span className="text-[12px] font-medium text-[#6b635b]">
                    {card.step}
                  </span>
                  <div className="mt-10 lg:mt-0">
                    <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.35rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#1f1c19]">
                      {card.title}
                    </h3>
                    <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#6b635b]">
                      {card.description}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {card.pills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-[2px] bg-[#e5d9ca] px-3 py-1.5 text-[12px] font-medium text-[#302c28]"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <div className="relative h-[240px] w-full overflow-hidden rounded-[2px] bg-[#e5d9ca] lg:h-full">
                    <img
                      src={WHY_PHOTOS[idx % WHY_PHOTOS.length]}
                      alt={card.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — TRANSFORMATIONS (2-COL HEADING + UNDERLINE TABS + SPRING DRAG SLIDER) */}
      <section className="bg-[#f7f5f0] py-20 sm:py-28">
        <div className="container-kova">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BlurReveal variant="tag">
                <SectionTag num="05" label="Transformations" />
              </BlurReveal>
              <WordBlurHeading
                lines={["Real results, side by side."]}
                accentFromWord={2}
                accentColor="#735a45"
                className="font-display mt-5 text-[clamp(2.1rem,4.2vw,3.45rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]"
              />
            </div>
            <BlurReveal
              variant="copy"
              delayMs={150}
              durationMs={1000}
              className="lg:col-span-5"
            >
              <p className="text-[15px] leading-relaxed text-[#6b635b]">
                Drag the handle to compare. Every result comes from our own
                chairs, photographed in the studio on the day.
              </p>
            </BlurReveal>
          </div>

          <BlurReveal variant="card" delayMs={100} distancePx={40} durationMs={1000}>
            <BeforeAfterSlider />
          </BlurReveal>
        </div>
      </section>

      {/* 06 — MEET THE STYLISTS (WARM SAND + STICKY LEFT + STAGGERED 2-COL MASONRY WITH ROLE PILLS) */}
      <section id="stylists" className="bg-[#e5d9ca] py-20 sm:py-28">
        <div className="container-kova grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <BlurReveal variant="tag">
                <div className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#f7f5f0] px-2.5 py-1 text-[12px] font-medium text-[#302c28]">
                  <span className="rounded-[2px] bg-[#1f1c19] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    06
                  </span>
                  <span>Meet the stylists</span>
                </div>
              </BlurReveal>
              <WordBlurHeading
                lines={["The hands behind", "every chair."]}
                accentLastLine
                accentColor="#735a45"
                className="font-display mt-5 text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#1f1c19]"
              />
              <BlurReveal variant="copy" delayMs={150} durationMs={1000}>
                <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-[#6b635b]">
                  Barbers and colourists who train together and share one floor.
                  Book the person, not just the service.
                </p>
              </BlurReveal>
              <BlurReveal variant="copy" delayMs={250} durationMs={1000}>
                <div className="mt-7">
                  <Link href="/stylists" className="btn-kova-dark">
                    <span>Book with a stylist</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </BlurReveal>
            </div>
          </div>

          {/* Exact Scissor Column A (50ms) + Column B (150ms, padding-top: 140px) masonry */}
          <div
            className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-6 lg:col-span-7"
            data-stylist-columns="true"
          >
            <BlurReveal
              variant="card"
              delayMs={50}
              distancePx={40}
              durationMs={1000}
              className="flex flex-col gap-12 lg:gap-14"
            >
              {colAStylists.map((st) => (
                <Link
                  key={st.slug}
                  href={`/stylists/${st.slug}`}
                  data-stylist-card={st.slug}
                  className="kova-stylist-card group flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#d6c8b6]">
                    <img
                      src={st.image}
                      alt={`${st.name} — ${st.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      data-stylist-role="true"
                      className="absolute top-4 left-4 rounded-[2px] bg-[#f7f5f0] px-3 py-1.5 text-[12px] font-medium leading-none text-[#1f1c19]"
                    >
                      {st.role}
                    </span>
                  </div>
                  <div className="pt-5">
                    <h3 className="kova-stylist-name font-display text-[22px] font-medium leading-tight">
                      {st.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#6b635b]">
                      {st.specialty}
                    </p>
                  </div>
                </Link>
              ))}
            </BlurReveal>

            <BlurReveal
              variant="card"
              delayMs={150}
              distancePx={40}
              durationMs={1000}
              className="flex flex-col gap-12 sm:pt-[110px] lg:gap-14 lg:pt-[140px]"
            >
              {colBStylists.map((st) => (
                <Link
                  key={st.slug}
                  href={`/stylists/${st.slug}`}
                  data-stylist-card={st.slug}
                  className="kova-stylist-card group flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#d6c8b6]">
                    <img
                      src={st.image}
                      alt={`${st.name} — ${st.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      data-stylist-role="true"
                      className="absolute top-4 left-4 rounded-[2px] bg-[#f7f5f0] px-3 py-1.5 text-[12px] font-medium leading-none text-[#1f1c19]"
                    >
                      {st.role}
                    </span>
                  </div>
                  <div className="pt-5">
                    <h3 className="kova-stylist-name font-display text-[22px] font-medium leading-tight">
                      {st.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#6b635b]">
                      {st.specialty}
                    </p>
                  </div>
                </Link>
              ))}
            </BlurReveal>
          </div>
        </div>
      </section>

      {/* 07 — YOUR VISIT (VERBATIM SCISSOR PINNED STAGE + SPRING RISE CARDS) */}
      <PinnedVisitSection />

      {/* 08 — CLIENT REVIEWS (REVIEW STAGE + AUTO-ADVANCE + FULL-WIDTH REVIEW TICKER) */}
      <section className="bg-[#f7f5f0] py-20 sm:py-28">
        <div className="container-kova">
          <BlurReveal variant="tag">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionTag num="08" label="Client reviews" />
              <div className="inline-flex items-center gap-1.5 text-[13px] text-[#6b635b]">
                <span className="inline-flex gap-0.5 text-[#735a45]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="ml-1">
                  {BRAND.rating} from {BRAND.reviewCount} Google reviews
                </span>
              </div>
            </div>
          </BlurReveal>
        </div>

        <BlurReveal variant="card" delayMs={100} distancePx={40} durationMs={1000}>
          <ReviewsShowcase />
        </BlurReveal>
      </section>

      {/* 09 — LOOKBOOK (WARM SAND + CURVED ARCHIVE SPRING SCROLL) */}
      <section className="bg-[#e5d9ca] py-20 sm:py-28">
        <div className="container-kova grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <BlurReveal variant="tag">
              <div className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#f7f5f0] px-2.5 py-1 text-[12px] font-medium text-[#302c28]">
                <span className="rounded-[2px] bg-[#1f1c19] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                  09
                </span>
                <span>Lookbook</span>
              </div>
            </BlurReveal>
            <WordBlurHeading
              lines={["Fresh from the chair."]}
              accentFromWord={2}
              accentColor="#735a45"
              className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]"
            />
          </div>
          <BlurReveal
            variant="copy"
            delayMs={150}
            durationMs={1000}
            className="lg:col-span-5"
          >
            <p className="text-[15px] leading-relaxed text-[#6b635b]">
              A rolling look at recent cuts, colour and grooming from our floor.
              Scroll to flip through the latest work.
            </p>
            <div className="mt-5">
              <Link href="/#booking" className="btn-kova-outline">
                <span>Book your look</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </BlurReveal>
        </div>

        <ScrollLookbook />
      </section>

      {/* 10 — FAQ */}
      <section className="bg-[#f7f5f0] py-20 sm:py-28">
        <div className="container-kova grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlurReveal variant="tag">
              <SectionTag num="10" label="FAQ" />
            </BlurReveal>
            <WordBlurHeading
              lines={["Questions, answered."]}
              accentFromWord={1}
              accentColor="#735a45"
              className="font-display mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]"
            />
            <BlurReveal variant="copy" delayMs={150} durationMs={1000}>
              <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-[#6b635b]">
                Cannot find what you are looking for? Call the studio and we will
                happily help.
              </p>
            </BlurReveal>
            <BlurReveal variant="copy" delayMs={250} durationMs={1000}>
              <div className="mt-6">
                <a href={BRAND.phoneHref} className="btn-kova-outline">
                  <span>Call the studio</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </BlurReveal>
          </div>

          <BlurReveal
            variant="card"
            delayMs={100}
            distancePx={32}
            durationMs={1000}
            className="lg:col-span-7"
          >
            <FaqList />
          </BlurReveal>
        </div>
      </section>

      {/* 11 — BOOKING */}
      <section id="booking" className="bg-[#e5d9ca] py-20 sm:py-28">
        <div className="container-kova grid grid-cols-1 gap-12 lg:grid-cols-12">
          <BlurReveal
            variant="card"
            delayMs={0}
            distancePx={40}
            durationMs={1000}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#f7f5f0] px-2.5 py-1 text-[12px] font-medium text-[#302c28]">
              <span className="rounded-[2px] bg-[#1f1c19] px-1.5 py-0.5 text-[11px] font-semibold text-white">
                11
              </span>
              <span>Booking</span>
            </div>
            <h2 className="font-display mt-5 text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#1f1c19]">
              Book your <span className="text-[#735a45]">chair.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6b635b]">
              Send a request and we will confirm your time within the hour.
              Prefer to talk? Call the studio.
            </p>

            <dl className="mt-8 divide-y divide-[#c2b8ab] border-t border-b border-[#c2b8ab] text-[14px]">
              <div className="py-4">
                <dt className="text-[12px] text-[#6b635b]">Visit us</dt>
                <dd className="mt-1 font-medium text-[#1f1c19]">{BRAND.address}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[12px] text-[#6b635b]">Opening hours</dt>
                <dd className="mt-1 font-medium text-[#1f1c19]">{BRAND.hours}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[12px] text-[#6b635b]">Call</dt>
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
          </BlurReveal>

          <BlurReveal
            variant="card"
            delayMs={120}
            distancePx={40}
            durationMs={1000}
            className="lg:col-span-7"
          >
            <BookingForm />
          </BlurReveal>
        </div>
      </section>
    </>
  );
}
