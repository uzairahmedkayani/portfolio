@AGENTS.md

# Portfolio: Uzair Ahmed Kayani

Single-page portfolio for Uzair Ahmed Kayani, a frontend engineer in Islamabad. Next.js 16 (App Router, `src/` dir), React 19, TypeScript, Tailwind CSS v4. No component library, no animation library.

## Commands

- `npm run dev`: dev server on http://localhost:3000
- `npm run build`: production build (also type-checks)
- `npm run lint`: ESLint

## Content rules

- `PORTFOLIO.md` is the source of truth for every fact on the site. `src/data/*.ts` mirrors it in typed form. Change PORTFOLIO.md first.
- Never invent experience, dates, metrics, clients or testimonials. If it isn't in PORTFOLIO.md, leave a `TODO` or ask.
- `TODO(linkedin)` marks content LinkedIn blocked from being fetched automatically. Don't fill it with guesses.

## Design concept: release notes

The page reads like the CHANGELOG of a software package called `uzair-ahmed-kayani`. The career is the version history, projects are what got shipped, and skills are the dependencies. It should feel like a developer's own side project made in their editor, not a template.

| Section | File | Anchor | On the page |
|---|---|---|---|
| Nav | `components/layout/Nav.tsx` | | Sticky bar: package name and version on the left, mono section links on the right, theme toggle. |
| Hero | `components/sections/Hero.tsx` | | `uzair-ahmed-kayani@2.0.0` with a `latest` tag, a large serif headline with a blinking caret, one sentence, GitHub/LinkedIn links. The page's only `h1`. |
| About | `components/sections/About.tsx` | `#about` | Titled `README`. Two or three short paragraphs of plain prose. |
| Experience | `components/sections/Experience.tsx` | `#releases` | Titled `Releases`. Vertical timeline of version tags, newest first (v2.0.0, v1.0.0, v0.x). Each release has a date range and Keep a Changelog groups (Added / Changed / Fixed). Education is v0.x. |
| Projects | `components/sections/Projects.tsx` | `#shipped` | Titled `Shipped`. Numbered list (#01, #02…), not a card grid. Featured projects get a short write-up; "More" gets one line each; the archive is a compact table or a collapsed `<details>`. |
| Skills | `components/sections/Skills.tsx` | `#dependencies` | Titled `dependencies`. Rendered like package.json: `dependencies`, `devDependencies`, `peerDependencies`. Values are the "where it shows up" notes from PORTFOLIO.md. |
| Contact | `components/sections/Contact.tsx` | `#contact` | Titled `Open an issue`. Email, GitHub, LinkedIn. |
| Footer | `components/layout/Footer.tsx` | | "Built by hand in PhpStorm · Islamabad", live PKT clock, year. |

Supporting files:

- `components/ui/VersionTag.tsx`: mono pill like `v2.0.0`; the `latest` variant is filled with `added`.
- `components/ui/SectionHeader.tsx`: muted mono `##` + serif title + optional count, with a dashed rule below. Sets the anchor `id`.
- `components/ui/ChangeList.tsx`: Added / Changed / Fixed lines with `+` / `~` / `−` glyphs (`added` / `ink-2` / `removed`).
- `components/ui/ProjectEntry.tsx`: one project in the Shipped list.
- `components/ui/Marker.tsx`: inline highlighter span. Slightly uneven edges via a background gradient, so it looks hand-drawn.
- `components/ui/ThemeToggle.tsx`: client component. Sets `data-theme` on `<html>` and remembers it in `localStorage` (wrap access in try/catch).
- `components/ui/LocalTime.tsx`: client component. Current time in `Asia/Karachi`, ticking every minute.
- `data/profile.ts`, `data/releases.ts`, `data/projects.ts`, `data/skills.ts`: typed content from PORTFOLIO.md.
- `types/content.ts`: `Profile`, `Release`, `Project`, `SkillGroup` types.
- `lib/dates.ts`: date range formatting, e.g. `Jun 2025 → now`.
- `public/images/projects/`: project screenshots, rendered with `next/image`.

## Visual rules

- **Tokens** are in `src/app/globals.css` and exposed to Tailwind: `bg-paper`, `bg-paper-2`, `text-ink`, `text-ink-2`, `border-rule`, `text-added`, `text-removed`, `bg-marker`, `font-display`, `font-sans`, `font-mono`. Don't hardcode hex values in components.
- **Dark mode**: the tokens flip by themselves (system preference, overridden by `[data-theme]` on `<html>`), so don't use Tailwind's `dark:` variant for colors.
- **Layout**: one left-aligned column, `max-w-3xl`, generous vertical rhythm between sections (around `py-24`). On `lg+`, a faint decorative line-number gutter in the left margin (`aria-hidden`).
- **Type**: Instrument Serif only for headlines (big, tight leading, italics for an emphasised word). IBM Plex Sans for body text. JetBrains Mono for anything meta: versions, dates, labels, nav, tags, code.
- **Borders, not shadows**: 1px `rule` lines, dashed between sections. Corner radius 0–2px. No drop-shadow cards, gradients, glassmorphism or blobs.
- **Color**: mostly ink on paper. `added` green is the one accent: `latest`, `+` glyphs, link hover. `removed` red only for `−` glyphs. Use `marker` for one or two highlighted phrases on the whole page, no more.
- **Motion**: small and purposeful, CSS only. Caret blink, a marker or underline sweep on link hover, releases that fade up once as they enter. All of it is disabled under `prefers-reduced-motion` (already handled globally).

## Make it look hand-built

- No "Hi, I'm Uzair 👋", no emoji, no typing-effect taglines, no particle backgrounds, no skill percentage bars, no full-screen hero with a scroll arrow.
- Avoid filler words: "passionate", "innovative", "cutting-edge", "seamless", "leveraging".
- Copy is first person, short, concrete and a little dry. Name the actual libraries and what was built.
- Uneven emphasis is good: a featured project takes more space than the rest. Avoid perfectly symmetric grids.
- The code should read like a careful engineer wrote it by hand: small components, plain props, no premature abstractions, no barrel files, comments only where something isn't obvious.

## Code conventions

- Server Components by default. `"use client"` only where state or effects are actually needed (ThemeToggle, LocalTime).
- `cacheComponents` is enabled in `next.config.ts`. Don't call `Date.now()` or `new Date()` during render; LocalTime reads the time inside `useEffect`.
- Sections import their data straight from `@/data/*`. `src/app/page.tsx` only composes, in order: Nav, Hero, About, Experience, Projects, Skills, Contact, Footer.
- Components use named exports (`export function Hero()`); Next.js route files (`page.tsx`, `layout.tsx`) keep default exports.
- Import alias `@/*` maps to `src/*`.
- Fonts load through `next/font/google` in `layout.tsx` and are exposed as CSS variables.
- Accessibility: one `h1`, an `h2` per section, visible focus ring (already global), AA contrast in both themes, decorative glyphs `aria-hidden`, external links with `rel="noopener noreferrer"`.
- Before stopping work on a change, run `npm run build` and `npm run lint` and make sure both pass.

## Status

- Done: scaffold, design tokens, fonts, metadata, favicon (`src/app/icon.svg`), placeholder `page.tsx`.
- Empty, to build: every file under `src/components`, `src/data`, `src/lib` and `src/types`.
- Content still missing: see the `TODO(linkedin)` and `TODO` entries in PORTFOLIO.md (headline, About, dates, education, email, resume PDF).
