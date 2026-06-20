# Rohan Dhanawade — AI Brand Platform

A premium, dark-first personal brand platform for an AI Engineer / Forward Deployed Engineer.
Built to land full-time AI roles and enterprise consulting engagements — not a template portfolio.

**Design language:** Vercel × Linear × Apple. Minimal, technical, executive.
**Themes:** dark (default) + a fully designed light mode, system-aware, no flash.

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 (CSS-variable theming) |
| Theme | `next-themes` (class strategy) |
| Animation | Framer Motion (reduced-motion aware) |
| Content | Typed TS data + MDX (Insights) via `next-mdx-remote` |
| Icons | lucide-react + hand-rolled brand SVGs |
| SEO | Metadata API, JSON-LD, dynamic OG image, sitemap, robots |
| Analytics | PostHog (optional, env-gated) |

> The original brief specified Next.js 15; `create-next-app` installed **Next 16**, a
> compatible superset. The hero/skills visuals use a tuned 2D canvas + SVG/CSS instead of
> Three.js — a deliberate call to protect the Lighthouse > 95 performance target. All
> pages are statically generated.

---

## Getting started

```bash
npm install        # already done if you received node_modules
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
```

Requirements: Node 18.18+ (developed on Node 24).

---

## Project structure

```
src/
  app/
    layout.tsx              # fonts, theme, header/footer, preloader, metadata
    page.tsx                # landing page (composes the 10 sections)
    about | projects | experience | insights | resume | contact | ask-rohan
    projects/[slug]         # case-study detail (SSG)
    insights/[slug]         # MDX article (SSG)
    icon / apple-icon / opengraph-image   # dynamic, branded
    sitemap.ts | robots.ts | manifest.ts
  components/
    layout/   # site-header, site-footer, page-header
    sections/ # hero, mission, timeline, featured-projects, skills-universe, …
    ui/       # button, card, badge, section, reveal, magnetic, spotlight-card, arch-flow
    fx/       # neural-field (hero canvas), preloader
    theme/    # provider + toggle
  content/insights/*.mdx    # blog posts (frontmatter + body)
  lib/
    site.ts                 # ← central config (name, links, headline, calendar)
    data/                   # experience, projects, skills, certifications, education, beyond
    insights.ts | schema.ts | format.ts | utils.ts
```

---

## Editing content

Almost everything lives in plain TypeScript — no CMS needed.

- **Identity, links, headline, résumé path, booking link:** `src/lib/site.ts`
- **Experience / timeline:** `src/lib/data/experience.ts`
- **Projects (case studies):** `src/lib/data/projects.ts`
- **Skills (orbit + matrix):** `src/lib/data/skills.ts`
- **Certifications:** `src/lib/data/certifications.ts`
- **Education & languages:** `src/lib/data/education.ts`
- **Beyond Engineering:** `src/lib/data/beyond.ts`
- **Insights (blog):** add an `.mdx` file in `src/content/insights/`:

  ```mdx
  ---
  title: "Your title"
  description: "One-line summary for cards + SEO"
  date: "2026-06-01"
  tag: "Agentic AI"
  ---

  Your markdown / MDX content…
  ```

- **Résumé PDF:** `public/Rohan-Dhanawade-CV.pdf` (replace to update the download).

### 👉 Placeholders to confirm (search the code for `TODO`)

1. **Booking link** — `calendarUrl` in `src/lib/site.ts` is a placeholder
   (`cal.com/rohan-dhanawade`). Set your real Cal.com/Calendly link; the Contact page
   has a ready slot for an inline embed.
2. **"AI News Automation"** project — copy in `projects.ts` is a tasteful placeholder
   (this one wasn't on the CV). Confirm or edit the details.
3. **Insights posts** — the four starter articles are solid drafts in your voice; review
   and make them yours.

Nothing is presented as a hard factual claim where the CV didn't support it.

---

## Theming

Colors are CSS variables in `src/app/globals.css` under `:root/.dark` (dark) and `.light`.
Tailwind utilities (`bg-card`, `text-muted`, `text-accent-strong`, …) map to them, so both
themes stay in sync automatically. The accent yellow is intentionally used at ~5–10%.

---

## Analytics (optional)

Privacy-friendly PostHog pageviews turn on automatically **only** when a key is present.

```bash
cp .env.example .env.local
# then set NEXT_PUBLIC_POSTHOG_KEY (and host if not EU cloud)
```

Without a key, no analytics code runs.

---

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import it in Vercel — framework auto-detected, zero config.
3. Set the production domain to `rohan-dhanawade.de`.
4. (Optional) add the PostHog env vars in Vercel project settings.

Update `site.url` in `src/lib/site.ts` if the domain changes (it drives canonical URLs,
sitemap, and OG metadata).

---

## Accessibility & performance

- WCAG-AA color contrast in both themes, visible focus rings, skip-to-content link.
- Semantic landmarks, keyboard-navigable nav + mobile menu.
- `prefers-reduced-motion` fully respected (CSS + Framer `MotionConfig` + canvas).
- Hero canvas pauses when off-screen or the tab is hidden.
- All routes are statically prerendered.
