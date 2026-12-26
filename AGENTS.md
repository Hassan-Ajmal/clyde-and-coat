# AGENTS.md — rules for any AI agent working in this repo

Read this before touching anything. These rules exist so the site stays
consistent no matter which model or tool edits it (Claude Code, Codex,
Copilot, Cline, OpenCode, Gemini…). If a request conflicts with these
rules, follow the rules and say why.

## Stack (do not change without being asked)

- Vite + React, **JavaScript only** (`.jsx`, no TypeScript).
- Tailwind CSS v4 (via `@tailwindcss/vite`). Theme tokens live in
  `src/index.css` under `@theme`.
- Icons: `lucide-react` only, through `src/components/ui/Icon.jsx`.
- No new dependencies unless the task truly needs one. No CSS-in-JS,
  no component libraries, no animation libraries by default.

## File map

| Path | What it is |
|---|---|
| `src/content.js` | **ALL** text and business info. Edit here first. |
| `src/index.css` | Design tokens (colors, fonts, radius). Re-skin here. |
| `src/App.jsx` | Page = ordered stack of sections. Reorder/remove here. |
| `src/sections/` | One file per page section (Navbar, Hero, Services…). |
| `src/components/ui/` | Shared primitives: Button, Card, Section, Container, Icon. |
| `index.html` | Title + meta description (update per client). |
| `public/` | Client photos/assets, referenced as `/file.jpg`. |

## Workflow rules (token-saving, non-negotiable)

1. **Content first.** Any copy/business change goes in `src/content.js`.
   Never hard-code text, prices, phone numbers or links inside components.
2. **Reuse before creating.** Use `Button`, `Card`, `Section`, `Container`,
   `Icon`. Only make a new component if nothing existing fits.
3. **One section per task.** Finish and verify one section before starting
   the next. Small tasks = better output, fewer wasted tokens.
4. **Commit after each good section.** `git add -A && git commit -m "..."`.
   A bad generation should cost one revert, not a rebuild.
5. **Never invent client facts.** No made-up prices, reviews, years in
   business, certifications or addresses. If info is missing, leave a
   clearly marked placeholder and list what you need.
6. **Check mobile.** Every change must work at 375px wide: no horizontal
   scroll, tap targets ≥ 40px, text readable without zooming.
7. **Run `npm run build`** after structural changes. Fix errors before
   declaring done.

## Design rules (clean, not AI-generic)

- **Breathing room wins.** Section padding comes from the `Section`
  component (`py-20 sm:py-24`). Don't invent new paddings or cram
  extra blocks into a section.
- **One accent color** (`--color-accent`). Everything else is ink,
  muted, paper, surface, line. No rainbow palettes.
- **No gradients, no glassmorphism, no glow shadows, no emoji icons.**
  Flat surfaces, 1px `border-line` borders, `rounded-card` corners.
- **Type:** Fraunces (`font-display`) for headings, Inter for body.
  Headings left-aligned, `text-balance`, sentence case — not Title Case
  Everywhere, no ALL-CAPS headlines (eyebrows are the exception).
- **Spacing scale:** stick to Tailwind steps already in use
  (gap-5 cards, gap-10/12 layout, mb-12 section headers). Consistent
  rhythm is what makes it look designed.
- **Copy tone:** plain, specific, human. Short sentences. No
  "elevate your experience", "cutting-edge solutions", "seamless",
  "unlock", "delve". Say what the business does and what it costs.
- **Images:** real client photos over stock. One strong image beats a
  collage. Always set meaningful `alt` text.

## Adding a section

1. Add its copy to `src/content.js` (export a named object with `id`).
2. Create `src/sections/Name.jsx` using `Section` + ui primitives.
3. Import it in `src/App.jsx` and place it in the stack.
4. If it needs a nav link, add to `navLinks` in `content.js`.
5. Alternate `tone="surface"` so adjacent sections don't blend.

## Adding a page (only if asked)

This starter is a single-page site. If a client needs more pages,
add `react-router-dom`, keep the same Navbar/Footer/content pattern,
and put each page's copy in `content.js`. Ask before adding routing.

## Re-skinning for a new client

1. `src/content.js` — replace all business info and copy.
2. `src/index.css` — change accent color (and fonts only if brand demands).
3. `index.html` — title + meta description.
4. `public/` — swap in client photos; set `hero.image` in content.js.
5. `npm run build`, check mobile, deploy.

## Project: Clyde & Coat (fictional test site)
- Fictional Glasgow painters & decorators. Test site, no real company.
- Palette: canvas #F6F3EE, sand #E9E2D6, deep teal #123332,
  ink #1C2424, muted #5E6462, hairline #D4CBBF,
  copper #B86B43 (accent only, about 5% of screen),
  copper-hover #9A5532. No pure black or white.
- Fonts: Cormorant Garamond headlines with italic accent words,
  Plus Jakarta Sans body.
- All copy lives in src/content.js. Dummy phone 0141 000 0000
  and dummy email hello@example.com stay marked dummy.
- Never invent reviews, star ratings, years in business or prices.
  Testimonials are labelled sample placeholders only.
- JavaScript project: .jsx components, no TypeScript files.
- Images imported in code, never '/src/assets/...' string paths.
  Placeholder panels keep explicit aspect-ratio classes.
- One section per task. After any change run npm run build
  and report the result.
- Never read or commit .env files. Never git push.