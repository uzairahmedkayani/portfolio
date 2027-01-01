@AGENTS.md

# Portfolio: Uzair Ahmed Kayani

Single-page portfolio for Uzair Ahmed Kayani, a frontend developer in Islamabad who works on canvas-based web apps. Next.js 16 (App Router, `src/` dir, static export), React 19, TypeScript, Tailwind CSS v4. No component library, no animation library.

The full plan is the Claude Doc [Portfolio Plan — Frontend Developer](https://claude.ai/artifact/14tbGSgzDojF9aFGk6ivJZ). This file is the working summary of it.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: production build (also type-checks); writes the static site to `out/`
- `npm run lint`: ESLint

## Content rules

- `PORTFOLIO.md` is the source of truth for every fact on the site. `src/data/*.ts` mirrors it in typed form. Change PORTFOLIO.md first.
- Never invent experience, dates, metrics, clients or testimonials. If it isn't in PORTFOLIO.md, leave a `TODO` or ask.
- `TODO(linkedin)` marks content LinkedIn blocked from being fetched automatically. Don't fill it with guesses.
- Never render a `TODO` on the page. Leave out the line, link or button until the value exists.
- Describe types of work, not projects. Never show product names, client names, screenshots, recordings, internal links or source code from the job, and never claim credit for specific client features.
- Everything under "Reference" in PORTFOLIO.md stays off the site in version 1. That includes the GitHub projects and the skills list.

## Design concept: Artboard

A calm, editorial dark page that borrows a few precise details from design editors: selection frames, a layers-style nav and inspector-style labels. The page's own design is the evidence for the canvas work it describes.

The metaphor lives only in details. Any detail that doesn't help reading or navigation gets cut.

| Section | File | Anchor | On the page |
|---|---|---|---|
| Nav | `components/layout/Nav.tsx` | | Slim sticky bar: name on the left, links to Development, Education and Contact, Résumé button. Below `lg` it becomes the name plus a Menu button. |
| Hero | `components/sections/Hero.tsx` | `#top` | Name and title (the page's only `h1`), one-line message, supporting line, location and availability, "Email me" and résumé actions. About 70–85% of the first screen. |
| Development | `components/sections/Development.tsx` | `#development` | `01 — Development`. One-line intro, then three artboard frames: canvas-based interfaces, Shopify theme development, design and usability. The largest section, but short. |
| Education | `components/sections/Education.tsx` | `#education` | `02 — Education`. The degree first, then three to five certificates, Google UX Design Certificate first. Compact. |
| Contact | `components/sections/Contact.tsx` | `#contact` | `03 — Contact`. One invitation, email as text with a mail link and copy button, LinkedIn, GitHub, résumé, location and time zone. |
| Footer | `components/layout/Footer.tsx` | | Name and location. Small. |

Not in version 1: projects, skills, experience, approach, testimonials, blog, services.

Supporting files:

- `components/layout/LayersRail.tsx`: from `xl`, a fixed left rail that lists the sections like a layers panel and replaces the top links.
- `components/layout/MobileMenu.tsx`: client component. Full-screen sheet built on a native `<dialog>`.
- `components/ui/SectionHeader.tsx`: small mono label (`01 — Development`) over a hairline rule, plus the `h2`.
- `components/ui/Artboard.tsx`: frame on a faint dot grid with a small label above it, such as `Work / Canvas interfaces`.
- `components/ui/Chip.tsx`: mono tool chip. Not interactive.
- `components/ui/CopyEmail.tsx`: client component. Copies the address and confirms through a polite live region.
- `components/ui/Reveal.tsx`: client component. One IntersectionObserver, reveals once.
- `lib/useActiveSection.ts`: client hook behind `aria-current` in the nav and the rail.
- `data/site.ts`, `data/development.ts`, `data/education.ts`: typed content from PORTFOLIO.md.
- `types/content.ts`: `Site`, `WorkType`, `Degree`, `Certificate` types.
- `public/resume.pdf`: stable résumé URL. Replace the file, keep the link.
- `public/images/`: portrait and social image, if added. `public/cursors/`: cursor PNGs.

## Visual rules

Colour values are starting points to check in the browser, not final.

| Token | Value | Use |
|---|---|---|
| `canvas` | `#0E0F11` | Page background |
| `surface` | `#15171A` | Artboard frames, menu sheet |
| `surface-2` | `#1C1F23` | Chips, raised controls |
| `line` | `#2A2E34` | Hairline borders, dot grid |
| `ink` | `#ECEDEE` | Text |
| `ink-2` | `#9BA1A9` | Muted text, labels |
| `select` | `#7C8CFF` | The "selection colour" |

- **Tokens** are CSS variables in `src/app/globals.css`, exposed to Tailwind (`bg-canvas`, `text-ink-2`, `border-line`, `text-select`). Don't hardcode hex values in components.
- **Dark only.** `color-scheme: dark`, no theme toggle, no `dark:` variants.
- **Accent:** `select` appears only on selection frames, focus rings, the active nav item and links. Nowhere else.
- **Type:** Geist for headings and body, tightly tracked at large sizes. Geist Mono for metadata only: labels, years, roles, chips. Two families at most.
- **Layout:** 12-column grid with generous margins and comfortable line lengths. The three artboards sit side by side on desktop and stack on phones.
- **Borders, not shadows:** 1px `line` hairlines. No drop-shadow cards, gradients, glassmorphism or blobs.
- **Signature details, three only:** the selection frame, the layers rail, the inspector labels. The cursor below is a finishing touch, added last.
- **Selection frame:** a 1px `select` outline with four small square handles. It shows on links and buttons, on hover and on keyboard focus alike. Artboards are text, not links, so they don't react.

## Motion and interaction

- CSS only. Opacity and transform only.
- Durations: `fast` 120–150ms (hover, focus, press), `base` 200–250ms (menu), `reveal` 400–500ms (a section's first appearance).
- Sections reveal once: a fade plus an 8–12px rise, staggering at most three children. Content must stay visible without JavaScript.
- No parallax, scroll hijacking, smooth-scroll libraries, marquees or text effects.
- `prefers-reduced-motion`: no transforms or staggers, fades of 150ms or less, instant anchor jumps.
- **Cursor:** native CSS cursor image only, inside `@media (hover: hover) and (pointer: fine)`, with `auto` as the fallback. Keep the I-beam over text and the hand on links. Never `cursor: none`.
- **Mobile menu:** focus moves in and stays in, Esc and the button close it, focus returns to the button, the page behind is inert.

## Responsive and accessibility

- Check at 375, 768, 1024, 1280 and 1440px. Side margins 20–24px on phones, body text 16–18px, headings with `clamp()`, hero title around 40–48px on phones.
- Tap targets at least 44×44px with 8px between them. Nothing exists only on hover.
- WCAG 2.2 AA: one `h1`, an `h2` per section, landmarks, real lists, `<time>` for dates, text contrast at least 4.5:1, state never shown by colour alone.
- "Skip to content" is the first focusable element. `scroll-margin-top` keeps headings clear of the sticky bar.
- Visible focus on every interactive element: 2px `select` outline, 2px offset. DOM order matches visual order, no positive `tabindex`.
- Decorative handles and grids are `aria-hidden`. External links use `rel="noopener noreferrer"`.

## Make it look hand-built

- No "Hi, I'm Uzair 👋", no emoji, no typing effects, no particle backgrounds, no skill bars or percentages, no scroll arrow.
- Avoid filler words: "passionate", "innovative", "cutting-edge", "seamless", "leveraging".
- Copy is first person, short and concrete. Use the wording in PORTFOLIO.md.
- The code should read like a careful engineer wrote it by hand: small components, plain props, no premature abstractions, no barrel files, comments only where something isn't obvious.

## Code conventions

- Static export: `output: "export"` in `next.config.ts`. It doesn't support `cacheComponents` or `partialPrefetching`, so both must be off. No server actions, rewrites, headers or default `next/image` optimisation; export AVIF or WebP at the sizes needed.
- Server Components by default. `"use client"` only where state or effects are actually needed.
- Sections import their data straight from `@/data/*`. `src/app/page.tsx` only composes, in order: Nav, Hero, Development, Education, Contact, Footer.
- Components use named exports (`export function Hero()`); Next.js route files (`page.tsx`, `layout.tsx`) keep default exports.
- Import alias `@/*` maps to `src/*`.
- Fonts load through `next/font/google` in `layout.tsx` and are exposed as CSS variables.
- No new runtime dependencies without asking. No GSAP, Lenis, Three.js or UI kits.
- Budgets on mobile: LCP under 2.5s, layout shift 0.05 or less, initial JavaScript around 100KB gzipped where the framework allows.
- SEO: title "Uzair Ahmed Kayani — Frontend Developer", description, Person structured data, sitemap and robots. Canonical URL and social image once there's a domain.
- Before stopping work on a change, run `npm run build` and `npm run lint` and make sure both pass.

## Status

- Done: every section, the nav, layers rail, mobile menu, selection frame, reveals, custom cursor, icon and metadata. Checked in Chrome at all five widths.
- Values still `null` in `src/data/` are `TODO` in PORTFOLIO.md: email, résumé, availability, certificate year and link. Their buttons and lines appear once filled in.
- The hero headline is the first of two drafts. Confirm it in PORTFOLIO.md.
- Not built yet: social image, and the sitemap, robots file and canonical URL (these need a domain).
- Initial JavaScript is about 136KB gzipped, over the 100KB target. Most of it is Next.js and React.
