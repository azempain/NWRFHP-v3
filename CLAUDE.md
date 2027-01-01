# NWRFHP Website - Development Guide

## Project Overview

North West Regional Fund for Health Promotion (NWRFHP) website - a Next.js 15 application for promoting healthcare services in Cameroon's North West Region.

**Tech Stack:**
- Next.js 15.5 (App Router)
- React 18.3
- TypeScript (strict mode)
- Tailwind CSS 4
- shadcn/ui components
- Radix UI primitives

## Design Style Guide

### Primary Color: rgb(0, 20, 220) - #0014DC

A vibrant, international blue used throughout the application for primary actions, brand identity, and accent elements.

**Color Palette:**
```css
--color-primary-50: #e6e8ff
--color-primary-100: #c0c5ff
--color-primary-200: #959eff
--color-primary-300: #6977ff
--color-primary-400: #3d50ff
--color-primary-500: #0014dc  /* Main primary blue */
--color-primary-600: #0010b8
--color-primary-700: #000c94
--color-primary-800: #000870
--color-primary-900: #00044c
--color-primary-950: #000228
```

**Accent Color (Teal):** `--color-accent-500: #00d1a7`, for small details only.

### Typography

- **Headings:** Schibsted Grotesk, applied to `h1`-`h3` in `globals.css`
- **Body:** Inter, 16px base, relaxed leading
- Both load through `next/font` in `src/app/layout.tsx`

### Design Principles

1. **Patients first:** lead with services, prices and how to get care
2. **Real photos, shown clearly:** no colour overlays on photos
3. **Plain layout:** left-aligned headings, solid colour, rules between rows
4. **Compact on phones:** put short facts in rows or strips, not one card each
5. **Accessibility:** WCAG 2.1 contrast, visible focus, 44px touch targets, reduced motion

### Component Patterns

- The homepage sections in `src/components/sections/` are the reference for new work.
- Avoid pill labels above headings, gradient text, blurred shapes, floating cards and hover lifts.
- Inner pages start with `PageHeader` and end with `ContactBand`, both in `src/components/shared/`. Figures go in `StatStrip`.
- **Prices** come from `src/data/uhc-packages.ts`.
- **Buttons:** `default` is solid blue, `outline` is the secondary action, `white` is for blue backgrounds.
- **Sections:** `py-12 lg:py-20` inside `.container`.

### Motion

Pages do not animate on scroll. Only dialogs and the menu move, and `globals.css` turns that off for reduced motion.

### Images

- Save photos as JPEG, at most 2000px on the long side and about 400 KB.
- Use plain file names without spaces.
- Set `sizes` on every `fill` image so phones download small files.
- Captions describe what the photo shows.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage with 6 sections
│   ├── health/            # Services and prices
│   ├── programs/          # Programs list & [slug] pages
│   ├── sections/          # Sections list & [slug] pages
│   ├── about/             # About page
│   ├── articles/          # Articles list & [slug] pages
│   ├── contact/           # Contact page
│   ├── gallery/           # Staff Gallery: staff directory, then activities and events
│   └── socials/           # Life at the Fund
├── components/
│   ├── gallery/           # Staff Gallery components
│   ├── sections/          # Homepage sections
│   ├── shared/            # page-header, contact-band, stat-strip, program-list, logo
│   ├── layout/            # Header & Footer
│   └── ui/                # shadcn UI components in use
├── config/
│   └── site.ts            # Centralized site configuration
├── data/
│   ├── staff.ts           # Staff list and groups, one entry per person
│   ├── social-committee.ts # Committee, built from staff.ts
│   ├── gallery.ts         # Activity photos and categories
│   ├── sections.ts        # Sections data with programs
│   ├── uhc-packages.ts    # UHC service packages
│   ├── milestones.ts      # About page timeline
│   ├── faqs.ts            # Common questions on /health
│   └── articles.ts        # Articles and their content blocks
├── lib/
│   └── utils.ts           # Utility functions
└── app/globals.css        # Global styles and Tailwind theme
```

## Key Configuration

**Site Config (src/config/site.ts):**
- Organization info, contact details
- Social media links
- Statistics (430 pharmacies, 850+ health workers, etc.)
- Footer links. The header menu is in `src/components/layout/header.tsx`

**Programs & Sections Data (src/data/sections.ts):**
- 3 sections (PPM, HPPS, UHC1) with nested programs
- Slug-based routing for sections and individual programs
- Photos, stats, features, objectives, beneficiaries, activities

**Staff Data (src/data/staff.ts):**
- One entry per person, with name, role, photo and group
- Used by `/gallery` and the social committee on `/socials`
- `src/data/__tests__/staff.test.ts` fails on duplicate people or missing photos
- `/team` URLs redirect to `/gallery`

## Development Commands

```bash
pnpm dev         # Development server (localhost:3000)
pnpm build       # Production build
pnpm start       # Production server
pnpm lint        # ESLint
pnpm test:ci     # Jest
```

## Key Files to Know

- `/src/app/globals.css` - Theme colors and base styles
- `/src/data/staff.ts` - Staff list
- `/src/config/site.ts` - Site-wide configuration
- `/src/components/shared/page-header.tsx` - Page title, intro and photo
- `/src/data/sections.ts` - Sections & programs data and types

## Common Patterns

**Creating a new page:**
```tsx
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";

export default function NewPage() {
  return (
    <>
      <PageHeader
        title="Page title"
        description="One or two plain sentences."
        image={{ src: "/images/photo.jpg", alt: "What the photo shows" }}
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="container">{/* Content */}</div>
      </section>
      <ContactBand title="A question?" description="Call or message us." />
    </>
  );
}
```

## Deployment

- Work on a branch and open a pull request into `main` on `azempain/NWRFHP-v3`. GitHub runs lint, type check, tests, build and a security audit.
- Merging to `main` publishes to https://www.nwrfundforhealth.org through Vercel in about a minute.
- All pages are built ahead of time. There is no database, API route or contact form; visitors call, message on WhatsApp or email.
- `pnpm build` rewrites `public/sitemap.xml` and `public/robots.txt`. Restore them unless the change is intended, since Vercel generates its own.
- Add notable changes to `CHANGELOG.md`.

## Notes

- All pages use the vibrant primary blue (#0014DC) consistently
- The site is light only. `globals.css` still has dark variables, but nothing turns them on
- The hospital is always written "Regional Hospital Bamenda"
- Use the PageHeader component for consistent page headers
