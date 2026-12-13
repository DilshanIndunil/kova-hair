# KOVA Hair Studio

An architectural, gender-neutral hair & grooming studio website built for **KOVA** in Fitzroy, Melbourne. Crafted with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in a **Warm Alabaster (`#f7f5f0`), Linen Sand (`#e5d9ca`) & Deep Charcoal (`#1f1c19`)** aesthetic.

---

## About KOVA

**KOVA Hair Studio** (*"The art of great hair."*) brings precision barbers, curl specialists, and low-tox colourists together on one calm open floor — priced transparently by service and time, never by gender.

- **Location:** 42 Gertrude Street, Fitzroy, Melbourne VIC 3065, Australia
- **Hours:** Tue to Sun, 9 am to 8 pm
- **Phone:** `+61 3 9018 4420`
- **Email:** `hello@kovahair.com.au`

---

## Screenshots

### Desktop — Framed Architectural Hero
![KOVA Hair Studio Desktop Hero](docs/screenshots/desktop-hero.png)

### Desktop — Stylists & Chair Directory
![KOVA Hair Studio Stylists](docs/screenshots/desktop-stylists.png)

### Mobile — Portrait Hero (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-hero.png" alt="KOVA Hair Studio Mobile View" width="340" />
</p>

---

## Key Highlights

- **Complete 10-Route Multi-Page Architecture:** Home (10 numbered sections), `/about`, `/services`, `/stylists` + individual stylist profile & booking pages (`/stylists/mei-tanaka`, `/stylists/liam-brooks`, `/stylists/elena-voss`, `/stylists/mateo-silva`), `/contact`, `/privacy`, `/terms`, and custom editorial `404`.
- **Interactive Studio Flows:** Tabbed Service Menu (`Cuts` / `Colour` / `Grooming` / `Care`), interactive drag-handle Before/After Transformations slider with 3 look tabs, interactive Client Reviews selector, FAQ accordion, and chair booking request form with pre-selected stylist support.
- **Zero-CLS Typography & Optimized Media:** Self-hosted **Plus Jakarta Sans** & **Inter** via `next/font/google`, single-download `<picture>` desktop + portrait-mobile heroes, and Retina-optimized JPEGs.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens
- **Icons:** Lucide React
- **Fonts:** Plus Jakarta Sans & Inter (`next/font/google`)
- **Package Manager:** Bun

---

## Running Locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. For production:

```bash
bun run build
bun run start
```
