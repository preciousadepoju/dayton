# Dayton Roof & Remodeling — Homepage Redesign Concept

**An unofficial, speculative website redesign concept by AXEL.**
Created for demonstration purposes only. Not commissioned by, affiliated with, or
endorsed by Dayton Roof & Remodeling. The page is marked `noindex, nofollow` and
carries a visible on-screen disclaimer.

A premium, production-quality homepage concept for an established Dayton, Ohio
roofing and exterior-remodeling company (founded 1947), built to show the gap
between the current site and a modern, conversion-focused one.

---

## 1. Tech stack

| Layer      | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | Next.js 14 (App Router)                  |
| Language   | TypeScript (strict)                      |
| Styling    | Tailwind CSS 3.4 + design tokens         |
| Icons      | lucide-react                             |
| Motion     | Framer Motion (subtle reveals only)      |
| Fonts      | Fraunces (display) + Libre Franklin (UI) |

Clean, modular components (`src/components`), centralized content
(`src/lib/content.ts`), semantic HTML, keyboard-accessible navigation and
accordion, ARIA attributes, and locally-bundled optimized imagery.

---

## 2. Local development

```bash
cd dayton-roof-redesign
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run lint         # eslint (next/core-web-vitals)
```

Requires Node 18.18+ (tested on Node 24).

---

## 3. Free preview deployment

The project is a standard Next.js app and deploys as-is to any of these free tiers:

- **Vercel** (recommended): `npx vercel` from the project root, or push to a Git
  repo and "Import Project" at vercel.com. Zero config.
- **Netlify**: connect the repo; build `npm run build`, publish via the Next.js
  runtime plugin.
- **Cloudflare Pages**: framework preset "Next.js".

To keep the preview private while demoing: use Vercel's password-protected
preview deployments (or a non-indexed preview URL). The app already sends
`robots: noindex, nofollow`.

---

## 4. Project structure

```
dayton-roof-redesign/
├─ public/images/           # optimized, locally-bundled representative photos
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx         # fonts, metadata, noindex
│  │  ├─ page.tsx           # homepage composition
│  │  └─ globals.css        # tokens, base, @layer components
│  ├─ components/
│  │  ├─ ui/                # Container, Button, Reveal, Photo, SectionHeader, Icon, Brand
│  │  ├─ UtilityBar.tsx  Navbar.tsx  Hero.tsx  Credibility.tsx
│  │  ├─ Services.tsx  History.tsx  WhyChoose.tsx  Gallery.tsx
│  │  ├─ Reviews.tsx  Process.tsx  Financing.tsx  ServiceAreas.tsx
│  │  ├─ Faq.tsx  FinalCta.tsx  Footer.tsx  DemoFlag.tsx
│  └─ lib/content.ts        # all verified company content in one place
└─ tailwind.config.ts       # palette + type scale tokens
```

---

## 5. Audit of the original website (daytonroof.com)

**Strengths (kept and amplified):**
- A genuinely strong trust story: *Trusted Since 1947*, the oldest local roofer.
- Real credentials: CertainTeed Master Shingle Applicator, CertainTeed Shingle
  Quality Specialist, NRCA member, BBB-accredited, HomeAdvisor Screened & Approved.
- A clear, repeated free-estimate call to action.

**Weaknesses addressed:**
- Dated WordPress rotating slider and weak visual hierarchy.
- Generic stacked content blocks with little storytelling.
- Placeholder/stock alt text left in production (`"DRR alt text goes here"`, a raw
  stock filename) — SEO and accessibility gaps.
- Reviews live on a separate page and never surface where buyers decide.
- Inconsistent typography and spacing; no deliberate type system.
- Header contact email is on a **different domain** (`chuck@daytonroofing.com`)
  than the website (`daytonroof.com`) — see open questions below.

---

## 6. Improvements introduced

- **Editorial design system**: a committed palette (slate-black ink, cool paper,
  oxblood brick accent, deep slate) and a real type scale pairing Fraunces with
  Libre Franklin. No generic template look, no excessive cards/pills/gradients.
- **Clear information architecture**: utility bar → nav → hero → credibility →
  services → history → why-us → work → reviews → process → financing → service
  areas → FAQ → final CTA → footer.
- **Conversion without aggression**: a sticky estimate CTA, phone always one tap
  away, a short demo estimate form, and a strong but honest closing section.
- **Trust surfaced early**: credentials band directly under the hero; reviews
  section links out to the company's real Google/BBB/Yelp/HomeAdvisor profiles.
- **Accessibility**: skip link, semantic landmarks, keyboard-operable menu and
  accordion, visible focus states, `prefers-reduced-motion` respected.
- **Performance fundamentals**: locally-bundled, resized, progressive JPEGs; lazy
  loading below the fold; minimal JS (only interactive components are client-side).

---

## 7. Potential features for the full paid redevelopment

Deliberately **out of scope** for this homepage demo — reserved for a paid engagement:

1. Full service pages (Residential Roofing, Commercial, Siding, Gutters, Windows
   & Doors) with per-service content, galleries and FAQs.
2. Real project portfolio / gallery powered by a CMS the owner can update.
3. Live reviews integration (Google Business Profile / BBB APIs) with schema.org
   `AggregateRating` for rich search results.
4. Working estimate form wired to email + CRM, with spam protection and file
   uploads (photos of the roof).
5. Online financing application / pre-qualification handoff.
6. Shingle-color visualizer (the current site has a "Shingle Colors" page).
7. Service-area landing pages per Miami Valley community for local SEO.
8. Blog / storm-response resource center.
9. Analytics, call tracking, and conversion dashboards.
10. Full technical SEO, sitemap, structured data, and performance budget.

---

## 8. Open questions, factual uncertainties & asset licensing

- **Photography**: every image in `/public/images` is a **representative** stock
  photograph (sourced under the Unsplash License, which permits commercial use).
  It is **not** of Dayton Roof & Remodeling projects. Real, authorized project
  photos should replace these before any launch.
- **Logo**: a simple typographic wordmark + mark is used in place of the company's
  actual logo, which has not been licensed for this concept.
- **Service-area list**: the specific Miami Valley communities listed are
  geographically accurate but should be confirmed against the company's actual
  coverage.
- **Contact email**: the site's header email uses `@daytonroofing.com`, a
  different domain from `daytonroof.com`. Confirm the correct address before use.
- **Testimonials**: none are reproduced. The reviews section is a labeled sample
  layout that links to the company's real review platforms; genuine reviews would
  be integrated with permission in the full build.
- No statistics, awards, ratings, warranties or financing terms have been invented.

---

## 9. Disclaimer

This is a concept demonstration. It must not be presented as an official Dayton
Roof & Remodeling website, nor imply the company commissioned it. The estimate
form is non-functional by design and transmits/stores nothing.
