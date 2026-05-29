# Kannan A — Portfolio

A clean, minimal developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

All text lives in [`lib/content.ts`](lib/content.ts) — profile, skills, experience, and
projects. Update that one file; the components read from it. No component edits needed
for content changes.

## Add your resume PDF

Export your resume to PDF, name it `Kannan_A_Resume.pdf`, and drop it in the `public/`
folder. The "Resume" button in the hero already points there (`/Kannan_A_Resume.pdf`).

## Deploy (free)

The fastest path is **Vercel**:

1. Push this folder to a GitHub repo.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Accept the defaults — Vercel auto-detects Next.js. Done.

For a fully static export (e.g. GitHub Pages), add `output: "export"` to
`next.config.mjs` and run `npm run build`.

## Structure

```
app/
  layout.tsx     # metadata, fonts, <html> shell
  page.tsx       # assembles all sections
  globals.css    # Tailwind + base styles
components/       # Hero, About, Skills, Experience, Projects, Contact, Nav
lib/content.ts    # ← all content lives here
```
