# AGENTS.md

## Source of truth
- `resume.tex` is the ONLY source of truth for facts (name, dates, employers, schools,
  degrees, grades, projects, technologies, metrics, links, certifications).
  `public/Mohammed_Taha_Resume.pdf` is its compiled output.
- `design/` is a Google Stitch visual/interaction reference only. Never treat its
  copy, numbers, URLs, or claims as factual.
- Before writing any user-facing text, verify it against `resume.tex`. If a design
  screen disagrees, invents, exaggerates, or omits something, use `resume.tex` and
  tell the user what differed in your summary.

## Hard rules for this project
- **No phone number anywhere** (no UI text, data file, link, or generated asset),
  even though `resume.tex` contains one. The linked resume PDF is the user's
  existing compiled file; do not display its phone number in the site UI.
- **No animation or sound yet.** `motion` is installed and `MotionConfig` is wired,
  but do not add motion components, keyframes, transitions, or audio until the
  user explicitly asks for them.
- **One reusable `Window` component** (`src/components/os/Window.tsx`) and **one
  desktop shell** (`src/components/os/DesktopShell.tsx`). Do not copy individual
  Stitch screens as separate pages or shells.
- **All content in data files** under `src/data/`. Components render data and own
  only structural/aria labels; never hardcode resume facts in JSX.
- **Below 768px use the mobile layout** (`useMediaQuery('(min-width: 768px)')` →
  `MobileShell`), with full-screen window sheets and 44px+ tap targets.
- Window metadata lives in the single `src/data/windows.ts` registry, which drives
  desktop icon rails, taskbar, All Windows launcher, mobile app grid, Terminal
  `open` commands, and URL hash deep links. Never hardcode window counts.

## Design tokens
- Prefer `design/DESIGN.md` for tokens when present. The Stitch export in this
  workspace did not include `DESIGN.md`, so tokens in `src/index.css` were
  transcribed verbatim from the identical `tailwind.config` block in
  `design/*/code.html`: paper `#F6F3EA`, ink `#171A17`, primary `#1F6F50`,
  secondary `#FF8A3D`, primary-container `#A5F3CC`, terminal
  `#171A17/#F6F3EA/#6EBA96`, 2px ink borders, hard offset shadows
  (window 6px, card 4px, button 3px, sm 2px), 28px paper grid, Space Grotesk /
  Inter / JetBrains Mono, Material Symbols Outlined.

## Known design export issues — do not reintroduce
- Never print `104` tests; resume says `100+`.
- Never use `makermemo.app`; use `https://makermemo.onrender.com/`.
- Never claim `Cut API latency by 40%`, `1,284 views`, or any other invented metric.
- Never use `github.com/taha` or `linkedin.com/in/taha`; use
  `https://github.com/mdtaha-dev` and `https://www.linkedin.com/in/mohammedtahaa/`.
- Do not add Vite to MakerMemo's stack (React, FastAPI, Supabase, Sarvam AI, Docker).
- Do not fake contact form delivery ("Message sent", "Sending…", "reply within 24
  hours IST"). There is no backend; compose a `mailto:` to
  `mohammedtaha.hashmi@gmail.com` instead. Do not add a form backend without approval.
- Illustrative UI data (MakerMemo draft sample, VibeKit preview, SecureScope sample
  log) must be clearly labeled as illustrative samples, never as real incidents or
  real product metrics.
- Do not claim "Open to full stack and mobile roles" unless the user confirms it;
  `profile.availability` is `null` by default.
- Do not embellish resume wording (e.g. "hands-on" workshops, "responsive" Eventra
  About page). Preserve exact dates and names from `resume.tex`.

## Stack and conventions
- Vite + React + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`, `@theme` in
  `src/index.css`) + `motion` (`motion/react`). No CDN Tailwind, no pasted Stitch HTML.
- Keep `design/` and `resume.tex` untouched. When resume facts change, update
  `src/data/*` and recompile the PDF to `public/Mohammed_Taha_Resume.pdf`.
- Accessibility: semantic HTML, aria labels/roles, keyboard-operable tabs/buttons/
  terminal, Escape to close the All Windows launcher, visible focus rings.
