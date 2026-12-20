# Pola Rafat — Portfolio

Personal portfolio site for **Pola Rafat**, Software Developer. Premium, minimal, dark, bilingual (English / Arabic) with full RTL support.

This repository currently contains **Phase 1: foundation and architecture**. Page content (bio, skills, experience, services, contact details) is intentionally not written yet.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript, `strict` |
| Styling | Tailwind CSS 3.4 with design tokens |
| Motion | Framer Motion (subtle entrance animations, disabled for `prefers-reduced-motion`) |
| Icons | Lucide React |
| i18n | Locale-segmented routing (`/en`, `/ar`) with typed dictionaries |

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you are redirected to `/en` or `/ar` depending on your saved language and browser settings.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (fails on type errors) |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |

## Routes

| Route | Page |
| --- | --- |
| `/` | Redirects to the visitor's locale |
| `/{locale}` | Home |
| `/{locale}/about` | About |
| `/{locale}/skills` | Skills |
| `/{locale}/experience` | Experience |
| `/{locale}/services` | Services |
| `/{locale}/contact` | Contact |

`{locale}` is `en` or `ar`. Both locales are prerendered at build time.

## Project structure

```
src/
  app/
    globals.css                  Design tokens, base styles, focus and skip-link styles
    [locale]/
      layout.tsx                 Root layout: html lang/dir, fonts, header, footer, metadata
      page.tsx                   Home (hero + section index)
      about|skills|experience|services|contact/page.tsx
      not-found.tsx              404
  components/
    layout/                      SiteHeader (client: mobile menu, active link), SiteFooter
    sections/                    SectionPlaceholder — shared shell for empty sections
    ui/                          Container, Section, PageHeader, EmptyState, Button, Reveal
    i18n/                        LocaleSwitcher
  i18n/
    config.ts                    Locale list, direction, labels, cookie name, path helpers
    get-dictionary.ts            Typed dictionary loader
    negotiate.ts                 Accept-Language negotiation
    messages/en.json             English copy (source of truth for the dictionary shape)
    messages/ar.json             Arabic copy
  lib/                           cx, navigation model, metadata helpers
  middleware.ts                  Locale detection and redirect
```

## Internationalization

- **Routing**: every page lives under a locale segment. `middleware.ts` redirects requests without one using, in order: the `NEXT_LOCALE` cookie, the browser's `Accept-Language`, then English.
- **Direction**: `<html lang dir>` is rendered on the server per locale (`ltr` / `rtl`), so the whole document — including the language switcher — flips direction on navigation, not just the text.
- **Persistence**: the switcher writes the `NEXT_LOCALE` cookie (one year), so the choice survives the next visit to `/`.
- **Content separation**: all copy lives in `src/i18n/messages/*.json`. Components receive the dictionary and never hard-code strings.
- **Type safety**: `get-dictionary.ts` derives the `Dictionary` type from `en.json` and asserts `ar.json` against it with `satisfies`, so a missing or extra Arabic key fails `npm run typecheck`.
- **Typography**: `--font-sans` resolves to Inter for English and IBM Plex Sans Arabic for Arabic; tracking tokens are zeroed for Arabic script, where letter-spacing breaks the joins.

## Design tokens

Tokens are CSS variables in `src/app/globals.css`, mapped to Tailwind utilities in `tailwind.config.ts`. Re-theming happens there, not in components.

| Token | Value |
| --- | --- |
| `background` | `#0B0D12` |
| `surface` | `#141821` |
| `surface-raised` | `#1A1F2B` |
| `accent` | `#6485FF` |
| `foreground` | `#F5F6FA` |
| `muted` | `#9299AA` |
| `border` | `#1E2430` |
| `border-strong` | `#2C3444` |

Type scale: `display`, `h1`, `h2`, `h3`, `body`, `small`, `eyebrow`. Radii stay small (6–12px), spacing follows Tailwind's scale, and layout width is capped by `max-w-content` (76rem) / `max-w-prose` (38rem).

## Content policy

Phase 1 ships no claims about Pola. There are no projects, testimonials, statistics, metrics, invented roles, achievements or contact details. Sections that will hold that content exist as routes with a short, honest empty state, ready to be filled in Phase 2.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page.
- Skip link to the main content.
- `aria-current="page"` on the active nav item, `aria-expanded` / `aria-controls` on the mobile menu, labelled navigation groups.
- Visible focus ring (`:focus-visible`) in the accent colour.
- Entrance animations are skipped when the visitor prefers reduced motion.
- Logical CSS properties (`start`/`end`, `ms`/`me`) so spacing mirrors correctly in RTL.

## Not included yet

- Page content (Phase 2).
- A projects section — excluded by the brief.
- Deployment configuration and a public URL.
