# PRD — Khyati Chaturvedi Developer Portfolio

A one-page editorial portfolio. All routes are statically generated and the site is deployed to Vercel.

## Operating rules

- Content is locked. Every visible name, date, link, number and description comes from `src/content/site.ts` and is copied verbatim from the verified content table below. Nothing is invented: no extra projects, metrics, testimonials, hobbies, languages, clients or skills.
- No emoji anywhere in UI copy, alt text, metadata, commits or comments. `npm run check:emoji` enforces this.
- Icons come only from `lucide-react` plus the bespoke sparkle and monogram.
- Fidelity target: colour-blocked sections, a giant flared serif wordmark with cropped outline echoes, square-edged cards overlapping section seams, sparkle bullets and fully rounded pills.
- Never commit a broken build. `npm run typecheck`, `npm run lint`, `npm run check:emoji`, `npm run check:content` and `npm run build` must all pass.

## Design system

### Colour tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--color-forest` | `#33493A` | Hero top, resume block, work section |
| `--color-forest-deep` | `#26372B` | Hover states, drawer backdrop |
| `--color-cream` | `#F6EEE1` | About and lower sections, text on dark |
| `--color-sand` | `#DCD2BF` | Hero wordmark |
| `--color-amber` | `#FBAD1B` | Experience card, pills, scroll cue, outline echoes, titles on forest |
| `--color-vermilion` | `#F05A31` | Sparkles, logo star, LinkedIn pill, active states |
| `--color-terracotta` | `#BF6539` | Hero photo backdrop, row hover fill |
| `--color-ink` | `#0B0B0A` | Hero band, contact card, black pills, body text on cream |
| `--color-ink-soft` | `#3A3A36` | Secondary text on cream |

No gradients except the photographic duotone on the hero portrait. No glows. One hard offset shadow (`4px 4px 0`) only on raised pills.

### Typography

| Role | Font | Weights |
| --- | --- | --- |
| Display | Fraunces | 700-900, opsz 144, SOFT 50-100, WONK 1 |
| Outline echo | Bodoni Moda | 400, transparent with a 1.5px amber stroke, scaleX 0.82 |
| Body / UI | Montserrat | 400, 500, 600 |
| Metadata | JetBrains Mono | 400, 500, uppercase, 0.04em tracking |

Fluid scale: `--text-mega` hero wordmark, `--text-hero` about heading, `--text-h2` section titles, `--text-h3` timeline years and project titles, `--text-body-lg` intro copy, `--text-meta` mono labels. Display line height 0.92, headings 1.0, body 1.55, display tracking -0.02em.

### Layout

Container 1200px with a side gutter of `clamp(1rem, 4vw, 2.5rem)`. Twelve-column grid at `lg`, single column below. Section padding `clamp(4rem, 10vw, 8rem)`. Pills are fully rounded; tiles are 0.5rem; everything else is square. Breakpoints 640 / 768 / 1024 / 1280.

### Motion

Ease-out-expo `cubic-bezier(0.22, 1, 0.36, 1)`, durations 180 / 420 / 800ms, 60ms stagger, spring `{ stiffness: 260, damping: 30 }`.

Patterns: masked line reveal for display text, outline echoes wiping in with clip-path, section reveal at 20% visibility, sparkle rotation, scroll cue bob, terracotta row wipe from the left, magnetic cue, decorative cursor dot, hero parallax capped at 40px. Only transform, opacity and clip-path are animated, and everything is wrapped in `MotionConfig reducedMotion="user"`.

## Page structure

1. Nav — sticky, transparent over the hero then cream with a hairline, hides on scroll down, vermilion sparkle marks the active section, text "Menu" on mobile.
2. Hero `#top` — forest band over an ink band, PORTFOLIO wordmark, portrait crossing the seam, a two-line outline echo of the full word beside the portrait, a cream sticky-note links card (GitHub, LinkedIn, Resume) pasted across the ink seam, blurb in the black band, yellow scroll cue straddling the bottom edge.
3. About `#about` — Hello section on cream, framed portrait with a cream circle, two amber pills overlapping the frame, vermilion LinkedIn pill, black contact card overlapping into the resume block.

Outline echoes are decorative and always render the whole word (PORTFOLIO, RESUME, WORK); the crop comes from the column they sit in, never from a truncated string.
4. Resume `#resume` — education timeline and technical skills on forest, amber experience card crossing into the cream block below.
5. Achievements & Leadership, Certifications, Tools & Deployment, Focus Areas on cream.
6. Selected Work `#work` — marquee band, filter chips, five editorial rows, project drawer with deep links.
7. Contact `#contact` — ink footer, availability line, three large link rows, copy-email button, back-to-top cue.

## Verified content

Identity: Khyati Chaturvedi, AI Developer / Software Development Engineer (SDE) / AI/ML Engineer, Chennai, Tamil Nadu, India.

| Item | Value |
| --- | --- |
| Email | khyatichaturvedi2004@gmail.com |
| Phone | +91 87553 39608 (`tel:+918755339608`) |
| Resume | https://drive.google.com/file/d/1RdoQaoZKrVPi16x0MMTheldv7UITIDwB/view?usp=sharing |
| GitHub | https://github.com/chaturvedikhyati |
| LinkedIn | https://www.linkedin.com/in/khyati-chaturvedi-231b733a2/ |
| Education | IIT Madras, BS Data Science and Applications, 2023 - Present |
| Internship | Web Development Intern, EduFutura Technologies Pvt. Ltd., Kanpur, September 2026 - November 2026 |
| Certificate | https://drive.google.com/file/d/1inOFTfhYNzUqhdwLoyV4K81PbDzQ3vup/view?usp=sharing |
| Letter of Recommendation | https://drive.google.com/file/d/1geW_xoZ8QOtRgMqCFi4FQ4AWP8Q7G3se/view?usp=sharing |
| Diploma in Programming (IIT Madras BS Degree, Sep 2026) | https://drive.google.com/file/d/1RQQmR6D9Dp9oAsUfqyd_p5u8ZTZxeekA/view?usp=sharing |
| Advanced Certificate in Machine Learning and Data Science (IITM CODE) | https://drive.google.com/file/d/1lOQqgbGgmkyMxQD5bvyAXjUTqH7DMiyt/view?usp=sharing |
| Advanced Certificate in Programming and Application Development (IITM CODE) | https://drive.google.com/file/d/1BecqXn2YKK2pWUtfpZG2TbindfX-_BZn/view?usp=sharing |

Projects, in order, exactly five: Suraksha (Apr 2026), LLM Data Analyzer (May 2026), Sales Forecasting (May 2026), SmartSac (May 2026), Expense Tracker (Feb 2026). The Sales Forecasting repository is spelled `Sales-Forcasting` on GitHub; that spelling is intentional and must not be corrected.

The earlier Gmail address used on previous drafts is retired. It is written into the audit script as a forbidden pattern, so it can never ship in copy, metadata or comments.

## Accessibility

One `h1`, an `h2` per section, `h3` for sub-groups. Landmarks for header, main and footer, with each section labelled. Decorative elements are `aria-hidden`. Interactive targets are at least 44px on mobile. Visible focus rings in vermilion. The drawer is a native `<dialog>` that restores focus to its trigger. Contrast results live in `docs/contrast.md`.

## Checks

```bash
npm run typecheck
npm run lint
npm run check:emoji
npm run check:content
npm run build
```

## Deployment appendix

Run these manually from the project root after the work is committed.

1. Confirm the tree is clean: `git status` says nothing to commit, and `git log --oneline` lists the commits.
2. Create the empty GitHub repository `portfolio-khyati` without a README, `.gitignore` or licence.
3. Link the remote and push:

```bash
git branch -M main
git remote add origin https://github.com/chaturvedikhyati/portfolio-khyati.git
git push -u origin main
```

Git Credential Manager opens a browser to sign in. No token needs to be pasted anywhere.

If the push is rejected because the remote already has commits:

```bash
git pull origin main --allow-unrelated-histories --no-rebase
git add -A
git commit -m "chore: merge remote initial commit"
git push -u origin main
```

4. Deploy on Vercel: import the repository at https://vercel.com/new, keep the detected Next.js preset, build command `npm run build`, install `npm install`, root `./`. Add `NEXT_PUBLIC_SITE_URL` with the production URL, then redeploy.

5. Adding the portrait later: put the file at `public/images/khyati-portrait.jpg`, commit and push. Vercel rebuilds and the build-time check switches the monogram fallback for the photo.
