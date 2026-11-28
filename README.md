# Web Developer Portfolio · Maria Zha-Zha C Bio

My portfolio as an AI-assisted full-stack web developer: six featured projects with **real screenshots**, case studies
(objective, business problem, architecture, features, process, challenges and solutions, verified results), a skills
map that links each job skill to the projects that prove it, and an ATS-friendly resume with a PDF download.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Playwright

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/ (no server needed)
npm start          # serve out/ at http://localhost:3000
```

## Test it

```bash
npm run check      # typecheck + content tests + build
npm run test:e2e   # real browser, 8 pages × 4 widths (uses installed Microsoft Edge; E2E_CHANNEL=chrome for Chrome)
```

The content tests check that every screenshot exists and has alt text, that every case study has all its sections,
that every job requirement is backed by a project, and that private projects never link to their source code.

The end-to-end test checks: each page loads, no sideways scrolling at 320/375/768/1280 px, one `<h1>` and one `<main>`,
all images load and have alt text, all links and buttons have names, no console errors, every internal link (and the
resume PDF) resolves, the mobile menu works, and the first Tab press reaches "Skip to content".

**Latest results (28 Nov 2026):** 6/6 content tests · 107/107 end-to-end checks.

## How it's organised

```
lib/projects.ts        all project content (one place to edit; status labels are honest)
lib/profile.ts         name, contact links, about, education, skills
app/page.tsx           home: hero, projects, skills map, process, about, contact
app/projects/[slug]/   one generated case-study page per project
app/resume/            ATS-friendly resume (also printed to the PDF)
components/            header/footer, status badge, screenshot frame
public/shots/          real screenshots captured from the running projects
scripts/               capture-shots.mjs, make-resume-pdf.mjs, serve-out.mjs
tests/                 content.test.ts (unit) and e2e.mjs (browser)
```

## Updating content

- **Edit a project:** change `lib/projects.ts`, then `npm run check`.
- **Update the resume:** edit `app/resume/page.tsx`, then `npm run build && npm run resume:pdf && npm run build`
  (the second build copies the new PDF into `out/`).
- **Refresh screenshots:** start each project locally on its port (listed at the top of `scripts/capture-shots.mjs`),
  **one Next.js app at a time** (three at once runs this laptop out of memory), then `npm run shots <prefix>`, e.g.
  `npm run shots booking`.

## Deploy (free)

The build is plain static files, so any free static host works. Vercel: import the GitHub repo, framework "Next.js",
no environment variables needed. Optional: set `NEXT_PUBLIC_SITE_URL` to the final address for link previews.

## Honesty rules

All test numbers were re-run on the date shown. Statuses say exactly where each project stands (Live, Completed,
Private preview, In development, Prototype). Private client or product code is described, never linked.
