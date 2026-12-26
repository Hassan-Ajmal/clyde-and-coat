# Site Starter

A reusable one-page website template for small local businesses.
Built for speed: re-skin it for a new client by editing **one content
file** and swapping colors/photos — then let any AI agent (Claude Code,
Codex, Copilot, Cline, OpenCode, Gemini) customise sections under the
same rules in `AGENTS.md`, so switching models mid-project doesn't
wreck consistency.

**Stack:** Vite + React (JavaScript) + Tailwind CSS v4 + lucide-react.
Nothing else. Clean design system, no gradient slop.

## Quick start

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node 18+.

## Re-skin for a new client (5 steps)

1. **Content** — edit `src/content.js`: business name, tagline, phone,
   email, address, hours, and every section's copy. This is the only
   file with client text in it.
2. **Colors** — edit the tokens in `src/index.css` (`@theme` block).
   Usually just change `--color-accent` and `--color-accent-dark`.
3. **Title/meta** — update `<title>` and the description in `index.html`.
4. **Photos** — drop client images in `public/`, set `hero.image`
   in `content.js` (e.g. `'/hero.jpg'`). No photo yet? Leave it `null`
   and the hero runs text-only, still clean.
5. **Sections** — reorder or remove sections in `src/App.jsx`.
   Build, check on mobile width, deploy.

## Folder map

```
src/
  content.js          ← ALL client text/info (edit first)
  index.css           ← design tokens (colors, fonts, radius)
  App.jsx             ← page = stack of sections
  sections/           ← Navbar, Hero, Features, Services, Pricing,
                        Testimonials, Faq, Cta, Contact, Footer
  components/ui/      ← Button, Card, Section, Container, Icon
public/               ← client photos/assets
AGENTS.md             ← rules every AI agent must follow
.muserules           ← same essentials for Cline/Roo-style tools
.github/muse-instructions.md  ← same essentials for Copilot
```

## Deploy

Static site — works anywhere:

- **Vercel / Netlify:** import the repo, framework preset "Vite",
  build command `npm run build`, output directory `dist`. Done.
- **Any static host:** upload the contents of `dist/` after building.

**Contact form:** front-end only by default (shows a thank-you state).
To receive real submissions, set `contact.formAction` in
`src/content.js` to a Formspree endpoint, or enable Netlify Forms.
Never put API keys or secrets in this repo.

## Token-saving workflow (for AI-assisted builds)

- **One section per prompt.** "Rewrite the Services section for a
  bakery" beats "build the whole site" — better output, fewer tokens.
- **Point the agent at the rules:** "Follow AGENTS.md. Edit
  content.js first." Every tool reads its rules file automatically.
- **Commit after each good section.** Bad generation = one revert.
- **Reuse components.** Tell the agent to use the ui/ primitives
  instead of inventing new markup each time.
- **Start from this template, not a blank page.** The model spends
  tokens on the client's content, not on re-deriving layout/CSS.
