# Portofolio Rama

Portfolio of **Rama Aufadha Risqullah** — Fullstack Engineer at PT Astra Graphia Information Technology (AGIT), Jakarta.

Live: https://portofolio-rama.vercel.app

## Concept

The portfolio is an engineering blueprint being drafted live: grid paper, dimension
lines, spec plates. One signal-yellow dimension line draws itself down the page as
you scroll, measuring every chapter. The ID card hangs from it like a spec plate.

Full design rationale: [`DESIGN.md`](DESIGN.md).

## Stack

- Next.js 16 (App Router, TypeScript) + Tailwind CSS v4
- GSAP + Lenis (motion engine in `src/engine/`, one clock, reduced-motion safe)
- No backend, no database. Static pages, deployed on Vercel.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
```

## Content

All content lives in one file: `src/data/site.ts` (projects, chapters, skills,
ID/EN strings). CV and photo are in `public/`.

## License

MIT — code only. Content, CV and photo belong to Rama Aufadha Risqullah.
