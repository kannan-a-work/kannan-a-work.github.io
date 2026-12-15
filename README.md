# Kannan A — Portfolio

Personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**,
exported as a static site and deployed to **GitHub Pages**.

Live: https://kannan-a-work.github.io

## Run locally

```bash
npm ci          # install exact dependency versions
npm run dev     # http://localhost:3000
```

Production check (same output GitHub Pages serves):

```bash
npm run build                       # static export into ./out
npx serve out                       # or: python -m http.server 4173 --directory out
```

## Deploy

Pushing to `main` deploys automatically via `.github/workflows/deploy.yml`
(build → upload `./out` → GitHub Pages):

```bash
git add -A
git commit -m "Update portfolio"
git push origin main
```

Progress: the repository's **Actions** tab.

## Edit content

All text lives in [`lib/content.ts`](lib/content.ts): profile, stats, about, skills,
experience, projects, and navigation. Components only read from it.

Resume: replace `public/Kannan_A_Resume.pdf` (keep the file name; every Resume button points to it).

## Structure

```
app/
  layout.tsx          # fonts, SEO / Open Graph metadata, html shell
  page.tsx            # assembles the sections
  icon.svg            # favicon (KA monogram)
  globals.css         # design tokens, layout shell, reveal + reduced-motion rules
components/
  Nav.tsx             # sticky nav, active-section indicator, accessible mobile menu
  Hero.tsx            # intro, CTAs, code panel, stats, tech strip
  About.tsx  Skills.tsx  Experience.tsx  Projects.tsx  Contact.tsx  Footer.tsx
  Section.tsx         # shared section header layout
  RevealObserver.tsx  # one IntersectionObserver for scroll reveals
  TimelineProgress.tsx# scroll-linked experience timeline rail
  icons.tsx           # UI icons + technology marks
lib/
  content.ts          # ← all content
  brandIcons.ts       # technology brand paths (Simple Icons, CC0)
  reveal.ts           # helper props for scroll-revealed elements
```

## Animation approach

No animation library: CSS transitions/keyframes on `transform` and `opacity`, plus a single
`IntersectionObserver`. Content stays visible without JavaScript, and all motion is disabled
under `prefers-reduced-motion: reduce`.
