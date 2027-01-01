# NWRFHP Website - Development Guide

## Project Overview

North West Regional Fund for Health Promotion (NWRFHP) website - a Next.js 15 application for promoting healthcare services in Cameroon's North West Region.

**Tech Stack:**
- Next.js 15.5.9 (App Router)
- React 18.3
- TypeScript (strict mode)
- Tailwind CSS 4
- CSS animations & transitions (no Framer Motion)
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
- Avoid pill labels above headings, gradient text, blurred shapes, floating cards and hover lifts. Pages that still use them (through `PageHero`) have not been redesigned yet.
- **Prices** come from `src/data/uhc-packages.ts`.
- **Buttons:** `default` is solid blue, `outline` is the secondary action, `white` is for blue backgrounds.
- **Sections:** `py-12 lg:py-20` inside `.container`.

### Animation Guidelines

All animations use native CSS transitions with a custom `useInView` hook (`src/hooks/use-in-view.ts`) powered by IntersectionObserver. Framer Motion has been fully removed.

**Core Hook - `useInView`:**
```tsx
const { ref, isInView } = useInView({ threshold: 0.1, rootMargin: "-100px", once: true });
```
Returns a `ref` to attach to an element and an `isInView` boolean that triggers CSS transitions.

**CSS Animation Pattern:**
```tsx
<div
  ref={ref}
  className={`transition-animate ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
  style={{ transitionDelay: '100ms' }}
>
```

**Utility Classes (defined in globals.css):**
- `transition-animate` - Base transition class (duration, easing, properties)
- `animate-fade-in` - Keyframe fade-in animation
- `animate-slide-up` - Keyframe slide-up animation
- `animate-hero-badge`, `animate-hero-image` - Hero-specific animations
- `stagger-children` + `is-visible` - Staggered child animations

**Settings:**
- Transitions trigger once by default (IntersectionObserver `once: true`)
- Default rootMargin: `-100px` (triggers slightly before element enters viewport)
- Stagger delays via inline `transitionDelay` styles

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage with 6 sections
│   ├── health/            # UHC page (modernized)
│   ├── programs/          # Programs list & [slug] pages
│   ├── sections/          # Sections list & [slug] pages
│   ├── about/             # About page
│   ├── articles/          # Articles list & [slug] pages
│   ├── contact/           # Contact page
│   ├── gallery/           # Staff Gallery: staff directory, then activities and events
│   └── socials/           # Social media page
├── components/
│   ├── gallery/           # Staff Gallery components
│   ├── sections/          # Homepage sections
│   ├── shared/            # page-hero, logo, scroll-to-top
│   ├── social/            # Social activities page
│   ├── layout/            # Header & Footer
│   └── ui/                # shadcn UI components in use
├── hooks/
│   └── use-in-view.ts     # IntersectionObserver hook for scroll animations
├── config/
│   └── site.ts            # Centralized site configuration
├── data/
│   ├── staff.ts           # Staff list and groups, one entry per person
│   ├── social-committee.ts # Committee, built from staff.ts
│   ├── gallery.ts         # Events, highlights and categories
│   ├── sections.ts        # Sections data with programs
│   ├── uhc-packages.ts    # UHC service packages
│   ├── milestones.ts      # About page timeline
│   ├── faqs.ts
│   └── articles.ts        # Articles and their content blocks
├── lib/
│   └── utils.ts           # Utility functions
└── app/globals.css        # Global styles, CSS animations & Tailwind theme
```

## Key Configuration

**Site Config (src/config/site.ts):**
- Organization info, contact details
- Social media links
- Statistics (217 pharmacies, 850+ health workers, etc.)
- Navigation and footer links

**Programs & Sections Data (src/data/sections.ts):**
- 3 sections (SMSS, SHPS, SUHC) with nested programs
- Slug-based routing for sections and individual programs
- Icons, colors, stats, features, objectives, beneficiaries, activities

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

- `/src/app/globals.css` - Theme colors, CSS animations, utility classes
- `/src/hooks/use-in-view.ts` - IntersectionObserver hook for scroll animations
- `/src/data/staff.ts` - Staff list
- `/src/config/site.ts` - Site-wide configuration
- `/src/components/shared/page-hero.tsx` - Reusable hero component
- `/src/data/sections.ts` - Sections & programs data and types

## Common Patterns

**Creating a new page with hero:**
```tsx
import { PageHero } from "@/components/shared/page-hero";
import { Icon } from "lucide-react";

export default function NewPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <PageHero
        badge={{ icon: Icon, text: "Badge Text" }}
        title="Page Title"
        titleHighlight="Highlighted"
        description="Page description text"
        backgroundImage="/images/background.jpg"
        overlay="gradient"
      >
        {/* CTA buttons */}
      </PageHero>
      {/* Page content */}
    </div>
  );
}
```

**Adding scroll animations to a section:**
```tsx
import { useInView } from "@/hooks/use-in-view";

function MySection() {
  const { ref, isInView } = useInView();

  return (
    <div ref={ref}>
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`transition-animate ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          {/* Content */}
        </div>
      ))}
    </div>
  );
}
```

## Deployment

The site is configured for Vercel deployment:
- Automatic builds on push
- next-sitemap for SEO
- Image optimization enabled
- ISR for dynamic pages

## Notes

- All pages use the vibrant primary blue (#0014DC) consistently
- Animations use pure CSS transitions + IntersectionObserver (no Framer Motion)
- Animations should be subtle and enhance UX, not distract
- Mobile navigation has slide animations
- Dark mode is supported via CSS variables
- Use the PageHero component for consistent page headers
- Mobile UX: cards that have hover dropdowns on desktop should be tappable links on mobile
