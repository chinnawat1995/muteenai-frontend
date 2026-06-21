# Mutelu — Frontend (มูเตลู)

Mobile-only Thai spiritual app. React + Vite + Tailwind v4, recreated from the
Theme 1 (Temple-Gold) design handoff in `design_handoff_mutelu/`.

## Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS v4** (CSS-first config, tokens in `src/index.css` `@theme`)
- **shadcn/ui** conventions (`src/components/ui`, `cn` in `src/utils/cn.ts`)
- **TanStack Router** (code-based, `src/app/router`)
- **TanStack Query** (data, `src/hooks` + `src/services`)
- **react-i18next** (Thai primary, `src/i18n`)
- date-fns, react-hook-form + zod, lucide-react (installed, ready for the next screens)

## Run

Uses **pnpm** (`packageManager` pinned in `package.json`).

```bash
pnpm install
pnpm dev           # http://localhost:5173
pnpm build         # tsc -b && vite build
pnpm typecheck     # tsc -b
pnpm lint          # eslint .   (also: lint:fix)
pnpm format        # prettier --write .   (also: format:check)
```

Code quality: **ESLint 9** (flat config, typescript-eslint + react-hooks +
react-refresh) and **Prettier 3** (`eslint-config-prettier` disables conflicting
stylistic rules).

## Architecture

```
src/
├── @types/          # shared TS types (Place, Reader, …)
├── app/
│   ├── layouts/     # MainLayout (tabbed shell)
│   ├── navigation/  # bottom-nav config
│   ├── pages/       # by feature: home, places, horoscope, credit, profile
│   └── router/      # code-based route tree (tabbed + immersive routes)
├── components/{shared,ui}/   # CrystalOrb, BottomNav, StatusBar, PhoneFrame · Button
├── configs/         # queryClient
├── constants/       # query keys
├── enums/  hooks/  i18n/  services/  utils/
```

## Built in this pass (core flow)

Project scaffold + shared chrome (phone frame, status bar, **crystal-ball bottom
nav** with the animated orb) and 5 screens:

1. **Home** (`/home`)
2. **Sacred Places — list** (`/places`)
3. **Place Detail** — full-page, immersive (`/places/:placeId`)
4. **Reader Picker** (`/readers`, the orb tab)
5. **Live Video Call** — immersive (`/call/:readerId`)

`/credit` and `/profile` are stub pages so the nav shell is complete.

## Notes / decisions

- **TanStack Router** used instead of the handoff's `react-router` suggestion (per request).
- **Mock data only** — `src/services/*.service.ts` simulate the API behind TanStack
  Query. The live call is **UI-only** (no Agora/LiveKit SDK in v1).
- **Credits, not baht**, for all services (reader prices in `เครดิต`). The temple
  entry fee `฿50` stays in baht (paid on-site), per the handoff.
- Orb animations respect `prefers-reduced-motion`.

## Not yet built

Onboarding, Map view, Search results, Horoscope result/share, Booking
confirmation, and full Credit / Profile screens.
