@AGENTS.md
@HANDOVER.md
@BRIEF.md

# Portfolio: varunthallapelly.com

Personal portfolio for Varun Thallapelly (Guildford, UK). Recruiters should leave thinking "he builds real
data and AI systems". Varun's private brief and handover (BRIEF.md, HANDOVER.md) live locally and are git-ignored.
Repo: github.com/varungopithallapelly/portfolio, branch `main`, deployed by Vercel on every push to `main`.

**Rule from Varun: never commit, push or deploy without telling him first and getting a yes.**

## Stack
- Next.js 16.2.4 (App Router), React 19.2, TypeScript strict, Tailwind v4 (`@import "tailwindcss"` in `app/globals.css`)
- framer-motion for animation, lucide-react for icons (no emojis anywhere on the site), `next/image` for images
- `@vapi-ai/web` for the voice assistants (loaded on click only), Resend for the contact form
- Path alias `@/*` → repo root. Scripts: `npm run dev`, `npm run build`, `npm run lint`

## Where things live
- `lib/data.ts`: **all content** (profile, nav, awards, metrics, jobs, education, projects, skills, drawings, GitHub repo list). Edit content here, not in components.
- `lib/assistants.ts`: Vapi public key, assistant IDs (`clone` = Varun's own-voice assistant, `support` = optical store demo), suggested questions.
- `app/layout.tsx`: fonts, metadata, JSON-LD, GTM, theme script, providers (`ThemeProvider` → `VapiProvider`), `CommandPalette`, `RecruiterPanel`.
- `app/page.tsx`: section order: Hero → About (01) → Achievements (02) → TalkToAI (03) → Experience (04) → Projects (05) → GitHubWidget (06) → Skills (07) → Beyond (08) → Contact (09) → Footer, plus the floating `VapiWidget`.
- `app/projects/[slug]/page.tsx` (server; static params + metadata) renders `ProjectView.tsx` (client): hero, overview/problem/solution, clickable `FlowDiagram`, before/after `Timeline`, `CashflowChart`, screenshots (only when `shots` exist), role + "what I'd do differently", results, stack, next project.
- `app/work/intel-arc-lora/page.tsx`: older LoRA build log in inline styles (legacy CSS var aliases keep it themed).
- `app/icon.svg`, `app/opengraph-image.tsx`: VT monogram favicon and share image. `components/Monogram.tsx` is the same mark as a component.
- `components/ui.tsx`: `Reveal`, `SectionHeading`, `SpotlightCard`, `Magnetic`, `CountUp`, `tintStyle`.
- `components/ProjectIcon.tsx`: maps `Project.icon` names to lucide icons.
- `components/VapiProvider.tsx`: one shared call for the whole site (`useVapi()`: status, transcript, start/ask/stop/toggleMute, mic-blocked error text) + `VoiceBars`.
- `public/images/awards/` (finalist badges + group photo; Varun is on the RIGHT), `public/images/press/` (Varun uploads article photos here), `public/images/drawings/` (Varun uploads AutoCAD/SketchUp work here, then list them in `drawings` in `lib/data.ts`).

## Conventions
- Styling is Tailwind utility classes plus the design tokens from `app/globals.css`: colours `bg, bg-2, surface, surface-2, ink, muted, subtle, line, line-strong, accent, accent-ink, on-accent, green, blue, violet, amber, pink, orange` (use as `text-ink`, `bg-surface`, `border-line`…); fonts `font-display` (Bricolage, headings), `font-serif` (Instrument Serif, italic emphasis and pull quotes), `font-sans` (Geist, body), `font-mono` (Geist Mono, labels).
- Headlines pair bold display text with one serif-italic phrase: `<Em>…</Em>` from `components/ui.tsx`. Numbers and currency use the `.num` class (Geist, tabular figures), never the display face.
- Motion is calm: `Reveal` fades up 18px over 0.8s; cards lift 2px on hover (`.card-hover`); no tilt, no rotate, no bounce. Keep it that way.
- Case studies: `app/projects/[slug]/ProjectView.tsx` reads `summary, facts, cause, before/changed, flow, methods, decisions, measures, timeline, chart, shots, results, role, lessons` from `lib/data.ts`. Add a field to the data, not a one-off to the page.
- Light "warm paper" theme is the default; dark is `<html data-theme="dark">`. Never hard-code colours except the two error reds (`#D93025`, `#B3261E`) and brand icon colours.
- Reusable classes in globals.css: `.card`, `.spotlight`, `.chip` (+ `.tint` with `--c`), `.eyebrow`, `.btn .btn-primary .btn-ghost`, `.kbd`, `.text-gradient`, `.underline-draw`, `.pulse-dot`, `.skeleton`.
- Section pattern: `<section id=… className="relative py-[clamp(90px,12vw,150px)]">` → container `mx-auto max-w-[1180px] px-5 sm:px-8` → `<SectionHeading index="0N" eyebrow title intro />`. Alternate sections use `border-y border-line bg-[color-mix(in_oklab,var(--bg-2)_70%,transparent)]`.
- Project hues come from `hue(p.hue)`; tint with `color-mix(in oklab, ${c} 12%, …)`.
- Every component under `components/` is `'use client'`. Before using any Next.js API, check `node_modules/next/dist/docs/` (see AGENTS.md). Dynamic route `params` is a Promise.
- Lint must stay clean: no `setState` directly inside `useEffect` bodies, no components defined inside render.

## Writing style (strict, from BRIEF.md)
Plain, direct, first person, short sentences. No buzzwords, no em dashes in site copy, no emojis. Concrete numbers over adjectives. Never invent numbers, clients, tools or outcomes: ask Varun.

## Facts to keep straight
- Payroll claim (Varun's wording): a one-week manual process; the calculation now takes under 10 seconds and the whole run is done in a day. Invoicing: two weeks → one day. Cashflow model: monthly loan repayments £25,200 → £15,000.
- Job dates: SD Care Data Analyst Oct 2024–present; SD Care IT Executive Nov 2023–Sep 2024; Trade Wins Oct 2022–Jul 2023.
- Awards 2026: finalist (not winner) at Surrey Care Awards (Digital & Technology Innovation, with Rijul Gupta) and Stars of Social Care (The Awesome Administrator Award).
- Never publish client names, NHS numbers, real payroll/invoice data, salary, home address or referees.

## Secrets
- Never commit `.env*`. Never print `RESEND_API_KEY` or any Vapi/Inworld private key. The Vapi *public* key in `lib/assistants.ts` is fine.
- The old Resend key leaked in commit `d913363` (public repo history): Varun must rotate it in Resend. Don't rewrite history without asking.
