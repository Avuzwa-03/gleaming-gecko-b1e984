# AGENTS.md

This document orients AI agents and developers working on this codebase.

## Project Overview

A single-page personal portfolio site for Avuzwa Sidliki, an emerging AI professional transitioning from a Real Estate background into AI, automation, and cloud computing. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (custom navy/teal/gold palette defined in `src/styles.css`) |
| Icons | lucide-react |
| Forms | Netlify Forms |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── contact.html   # Static HTML skeleton so Netlify's build bot detects the contact form
│   └── favicon.ico
├── src
│   ├── components
│   │   ├── nav.tsx             # Sticky nav bar with scrollspy + mobile menu
│   │   ├── reveal.tsx          # IntersectionObserver-based scroll-reveal wrapper
│   │   ├── network-visual.tsx  # Abstract connected-nodes hero SVG
│   │   └── ui/                 # Radix-based primitives (Card, Badge, etc.)
│   ├── lib/utils.ts    # cn() class merge helper
│   ├── routes
│   │   ├── __root.tsx  # Root layout: fonts, SEO meta, document shell
│   │   └── index.tsx   # The entire one-page site (all sections)
│   ├── router.tsx
│   └── styles.css      # Tailwind theme tokens + palette
├── netlify.toml
├── package.json
└── tsconfig.json
```

## Key Concepts

### Single-page layout

Everything lives in `src/routes/index.tsx` as one component per section (Hero, About, Snapshot, Skills, FeaturedProject, Certifications, Education, Journey, WhyAI, CareerInterests, ProfessionalValue, Contact, Footer). Sections are anchored by `id` and linked from `src/components/nav.tsx`. There is intentionally only one route — do not split sections into separate pages without a reason, since the nav/scrollspy model depends on same-page anchors.

### Content rules

Copy in `index.tsx` only reflects information actually provided (education, certifications, the AI Productivity Assistant project). Contact links (LinkedIn, email, CV, project URLs) are wired as disabled/placeholder CTAs with a `title` explaining what to add — do not invent real URLs, metrics, employment history, or testimonials. When real links become available, replace the placeholder `href`/`disabled` attributes in the `Contact`, `Footer`, and `FeaturedProject` components.

### Certification status

The AWS Certified Cloud Practitioner certification is explicitly labeled "In Progress" (gold badge) versus the Google AI Certification labeled "Completed" (teal badge). Keep this distinction accurate if certification status changes.

### Netlify Forms

The contact form posts to `/contact.html`, a static skeleton in `public/` required for Netlify's build-time form detection (SSR apps can't have their forms detected client-side). If the form's fields change, update `public/contact.html` to match.

## Development Commands

```bash
npm run dev      # Start dev server (vite dev --port 3000)
npm run build    # Production build
```

## Conventions

- Components: PascalCase, one file per concern in `src/components/`
- Section components inside `index.tsx`: PascalCase functions, not separate files (kept together since they share the single page's data flow)
- Tailwind utility classes; `cn()` for conditional merges
- Palette tokens (navy `#0F172A`, secondary navy `#1B2A4A`, teal `#2A7F8E`, gold `#C9A227`, light gray `#F4F6F8`, charcoal `#2D3748`) are used as literal hex values in class names (e.g. `bg-[#0F172A]`) rather than abstracted Tailwind color names, to match the exact approved brand palette
