# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Next.js version note:** This project uses Next.js 16 (Turbopack). APIs, conventions, and file structure may differ from training data. Check `node_modules/next/dist/docs/` for the authoritative guide before writing any Next.js-specific code.

## Commands

```bash
npm run dev        # dev server → localhost:3000
npm run build      # production build (includes type-check)
npm run lint       # ESLint
npx tsc --noEmit   # type-check without emitting
```

No test suite yet. Always run `tsc --noEmit` before finishing a change — it's the primary correctness gate.

## Architecture

Klartext is a **single-page client app** inside a Next.js App Router shell. There is one route (`/`). Navigation between the five screens is entirely client-side state — no URL changes, no server components beyond the root layout.

### Data flow

```
src/lib/data.ts           ← static fixture data: personas, categories, actions, STRINGS (DE/EN), formatters
        ↓
src/store/useAppStore.ts  ← Zustand store; single source of truth for all runtime state
        ↓
src/app/page.tsx          ← renders the active screen based on store.tab; mounts global chrome
        ↓
src/components/screens/   ← Dashboard · Verdict · Forecast · Actions · Settings
```

Every screen reads `useAppStore()` directly — no prop drilling. The store manages: `tab`, `lang` (DE/EN), `theme` (dark/light/system), `persona` (demo switcher), `privacyMode`, chat state, and toasts. Only `theme` and `lang` persist to `localStorage`.

### Theme system

Theme is toggled by adding/removing the `.dark` class on `<html>`. This happens in `page.tsx`'s `useEffect` (on mount and theme change) and mirrored in `Settings.tsx`. All colors are CSS custom properties defined in `src/app/globals.css` — under `:root` for light mode and `.dark` for dark mode.

**Never hard-code colors** — always use `var(--token-name)`.

- Dark default: `--primary: #D4FF66` (lime), `--on-primary: #0A0B0E`
- Light: `--primary: #0A0B0E` (ink), `--on-primary: #D4FF66`

### Styling convention

- **Inline `style` props** for anything that references a CSS custom property (`var(--...)`) — required for runtime theme switching.
- **Tailwind classes** only for static utilities (`rounded-2xl`, `flex`, `border`, etc.) where no token substitution is needed.
- `.pressable` (defined in `globals.css`) gives the `scale(0.97)` press animation — use it on all tappable elements.

### Key files

| File | Role |
|---|---|
| `src/lib/data.ts` | All fixture data + TypeScript types + `STRINGS` DE/EN object + `fmtCurrency`/`fmtCompact`. When adding strings, update both language objects. |
| `src/store/useAppStore.ts` | Zustand store. Persisted slice: `theme`, `lang` only. |
| `src/app/globals.css` | Full design token set, animation keyframes (`kt-fade`, `kt-slide-up`, `kt-rise`, `kt-pulse-ring`), `.app-shell` mobile container (max 430px, centered). |
| `src/lib/supabase.ts` | Browser Supabase client — not yet wired to real data. |
| `supabase/schema.sql` | Full DB schema with RLS policies. Apply in Supabase SQL editor to bootstrap the database. |

### Charts

Recharts is used throughout (AreaChart, LineChart, PieChart/donut). Charts are always client-only and wrapped in `<ResponsiveContainer>`. They emit harmless dimension warnings during SSG — ignore them. Tooltip `contentStyle` must use `var(--bg-raised)` / `var(--border)` to follow the theme.

### AI Chat

`ChatSheet` (`src/components/layout/ChatSheet.tsx`) is a bottom sheet mounted globally in `page.tsx`. Open it via `useAppStore().openChat(prompt?, voice?)`. The FAB opens text mode on tap, voice mode on 350 ms hold. Current responses are local fixtures (`SAMPLE_RESPONSES`) — replace with an API route call when wiring the real backend.

### Adding a new screen

1. Create `src/components/screens/NewScreen.tsx`.
2. Add the new `TabId` to the union in `useAppStore.ts`.
3. Add a tab entry to the `TABS` array in `TabBar.tsx`.
4. Add a `case` to the screen switch in `page.tsx`.
5. Add nav labels to `STRINGS.de.nav` and `STRINGS.en.nav` in `data.ts`.

### Environment variables

Copy `.env.local.example` → `.env.local`. Required to run with a real backend:

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

`STRIPE_SECRET_KEY` and `ANTHROPIC_API_KEY` are only needed when implementing subscription billing and AI verdict generation respectively.

### Demo personas

`src/lib/data.ts` exports three hardcoded personas (`anna` · `markus` · `jonas`) that drive all screen content until real bank data is connected. Switch between them in Settings → Demo Scenario. When real Supabase data is wired, the `Persona` interface in `data.ts` is the canonical TypeScript shape to match.
