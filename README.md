# Khyati Chaturvedi — Developer Portfolio

An editorial, single-page portfolio for Khyati Chaturvedi: AI Developer, Software Development Engineer and AI/ML Engineer based in Chennai.

Built with colour-blocked sections, a giant flared serif wordmark, full-word outline echoes and overlapping cards. Projects open in an accessible detail drawer rather than a separate page, so the site stays a single static route.

## Tech stack

- Next.js (App Router, TypeScript, `src/` directory) with every route statically generated
- Tailwind CSS v4, configured in CSS through `@theme`
- `motion` for reveals, parallax and the drawer
- `lenis` for smooth scrolling
- `lucide-react` for interface icons, plus a bespoke sparkle and monogram
- Fonts self-hosted at build time through `next/font/google`: Fraunces, Bodoni Moda, Montserrat, JetBrains Mono

Node.js 20.9 or newer (22 LTS recommended).

## Scripts

```bash
npm run dev           # local development server
npm run build         # static production build
npm start             # serve the production build
npm run lint          # ESLint
npm run typecheck     # tsc --noEmit
npm run check:emoji   # fails on any emoji in source or content
npm run check:content # fails on stale contact details, unverified copy or a wrong project count
```

## Add or change the portrait

The portrait is read at build time.

1. Put your photo at `public/images/khyati-portrait.jpg` (portrait orientation, at least 1200 x 1500 px, subject centred).
2. Rebuild (`npm run build`) or restart `npm run dev`.

If the file is missing, both portrait frames fall back to the KC monogram and a small label, so the layout never breaks. `public/images/README.txt` repeats this.

## Edit content

Every visible word, date, link and label lives in [`src/content/site.ts`](src/content/site.ts). Components never hardcode copy, so editing that one file updates the hero, resume, projects and footer.

Project descriptions and flow steps are copied verbatim from the source résumé. Keep them that way.

## Accessibility and motion

- One `h1`, an `h2` per section and `h3` for sub-groups; every decorative element is `aria-hidden`.
- The project drawer is a native `<dialog>` (focus trap and Escape come from the platform) and returns focus to the row that opened it.
- All motion is limited to transform, opacity and clip-path and is wrapped in `MotionConfig reducedMotion="user"`. Scroll parallax is bound to motion values, which bypass that config, so `[data-parallax]` transforms are neutralised in `globals.css` under `prefers-reduced-motion`. Smooth scrolling, the custom cursor, spins, bobs and parallax all switch off when the operating system asks for reduced motion. Entry reveals are built so the server and client markup match, so reduced-motion visitors get no hydration warning.
- Contrast pairs are recorded in [`docs/contrast.md`](docs/contrast.md).

## Deploy

The site builds to static output and is intended for Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical links, the sitemap and Open Graph metadata use the right host. See the deployment appendix in `PRD.md` for the manual push and import steps.
