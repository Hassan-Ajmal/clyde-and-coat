# Copilot instructions

Follow `AGENTS.md` in the repo root — it is the source of truth for
stack, design and workflow rules. Essentials:

- Vite + React, **JavaScript only** (no TypeScript), Tailwind CSS v4,
  `lucide-react` icons via `src/components/ui/Icon.jsx`.
- All copy and business info lives in `src/content.js`. Never hard-code
  text, prices or contact details inside components.
- Colors/fonts/radius are design tokens in `src/index.css` (`@theme`):
  `bg-paper`, `text-ink`, `text-muted`, `bg-accent`, `border-line`,
  `font-display`, `rounded-card`, `rounded-btn`. One accent color only.
- Reuse `src/components/ui/` primitives (Button, Card, Section,
  Container) and the section pattern in `src/sections/`; page order is
  controlled in `src/App.jsx`.
- Design: clean and restrained — generous whitespace, flat surfaces,
  1px borders, no gradients/glassmorphism/emoji icons, plain specific
  copy. Headings in Fraunces, body in Inter.
- Never invent client facts, prices or testimonials; use clearly
  marked placeholders.
- Keep mobile (375px) working; suggest a git commit after each
  completed section.
