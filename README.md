# react-portfolio

My personal portfolio site. Next.js 14 (App Router), Tailwind, deployed to Vercel.

## Stack

- Next.js 14 with App Router
- Tailwind CSS for styles
- MDX for case-study pages
- Vercel for deploy (zero-config push-to-deploy)
- Plausible for analytics (privacy-respecting, no cookies)

## Running locally

```bash
pnpm install
pnpm dev
# http://localhost:3000
```

## Structure

```
src/
  app/
    page.tsx              # landing
    work/[slug]/page.tsx  # case studies
    about/page.tsx
    contact/page.tsx
  components/
    Hero.tsx
    CaseStudyCard.tsx
    Footer.tsx
  content/
    case-studies/         # MDX
  lib/
    case-studies.ts       # MDX loader
```

## Deploy

Push to `main` → Vercel builds + deploys. Preview deploys for every PR. Production URL: `https://example.com`.
