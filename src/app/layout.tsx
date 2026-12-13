import type { Metadata } from "next";
import React from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/kova";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kova-hair-melbourne.vercel.app"),
  title: {
    default: `${BRAND.name} | Hair Studio in Fitzroy, Melbourne — Cuts, Colour & Grooming`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Cuts, colour and grooming for every head of hair in Fitzroy, Melbourne. Gender-neutral pricing, barbers and colourists sharing one calm open floor.",
  openGraph: {
    type: "website",
    siteName: BRAND.fullName,
    title: `${BRAND.name} — The Art of Great Hair`,
    description:
      "Precision cuts, skin fades, balayage, curls and hot towel grooming on Gertrude Street, Fitzroy, Melbourne.",
    images: [{ url: "/images/hero-desktop.jpg", width: 1600, height: 900 }],
  },
};

const navInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var isHome = window.location.pathname === '/';
    var y = window.scrollY || 0;
    root.setAttribute('data-nav', y <= 24 ? (isHome ? 'hero' : 'top') : 'solid');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: navInitScript }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll lerp={0.09} />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
