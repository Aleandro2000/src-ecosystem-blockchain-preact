# SRC Ecosystem — Frontend/UI-UX Assessment

A responsive dashboard application built for the **SRC Ecosystem** frontend/UI-UX assessment. Implements all four required tasks with a dark glassmorphism theme inspired by the SRC Ecosystem branding.

---

## ✅ Task Completion Summary

### Task 1 — Dashboard UI Implementation

- **Collapsible sidebar** navigation (desktop) with icon-only mode + **top navigation bar** (mobile) with hamburger menu
- **4 statistics cards** (Total Treasury, 24h Volume, Throughput, Pending) — real-time auto-refresh every 8s
- **Recent transactions table** with search filtering, date sorting, and status pills (completed/pending/failed)
- **Throughput chart** (24h bar chart) and **priority queue** panel
- Fully **responsive** — grid adapts from 1 to 4 columns; table switches to card layout on mobile
- Reusable `StatCard` and `TransactionsTable` components wrapped with `React.memo`

### Task 2 — Multi-Step Onboarding Workflow

- **4-step wizard**: Company Information → KYC/KYB Upload → Wallet Connection → Review & Submit
- **Per-step validation** — required fields, email format, wallet address length
- **Visual stepper** with color-coded icons (active/done/upcoming) and connector lines
- **Loading state** (spinner + message), **success state** (checkmark + "Start Over"), **error state** (X + "Retry")
- Steps are clickable to navigate back; mobile-friendly layout

### Task 3 — API Integration Challenge

- Fetches live cryptocurrency data from the **CoinGecko** public API (top 20 coins by market cap)
- **React Query** with `refetchInterval: 60s`, `staleTime: 55s`, and `gcTime: 5min`
- **Rate-limit handling** — detects HTTP 429, retries with exponential backoff (30s, 60s), shows specific message
- **Loading state** (spinner), **error state** (with rate-limit vs generic message), **empty state** (Inbox icon + "No Market Data")
- **Refresh button** with spinning icon during fetch
- Inline **sparkline charts** (7-day price trend) per coin
- Responsive table (desktop) / card layout (mobile)

### Task 4 — Transaction UX Mini Challenge

- **Transfer form** with amount (USD) and recipient wallet address inputs
- **Confirmation modal** showing: amount, wallet address, network fee breakdown
- **4 modal states**: Confirm (with "Send Now") → Pending (spinner) → Success (checkmark + amount) / Failure (X + "Retry")
- Backdrop click to dismiss; disabled Send button until fields are filled
- **Trust-building feature cards**: Secure (multi-sig), Instant (sub-second), Cross-chain (10+ networks), Compliant (KYC/AML)

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | **Preact** 10.29 (React-compatible via `preact/compat`) + **TypeScript** 6.0 |
| Build Tool | **Vite** 8.0 with HMR |
| Styling | **Tailwind CSS v4** via `@tailwindcss/vite` plugin |
| Routing | **React Router** 7.15 (client-side, URL-based) |
| State Management | **Zustand** 5.0 (isolated stores, persisted to IndexedDB) |
| Serialization | **SuperJSON** for IndexedDB serialization |
| Data Fetching | **React Query** (`@tanstack/react-query` 5.100) |
| Icons | **Lucide React** |
| Testing | **Playwright** 1.60 (23 E2E tests, Chromium) |
| Code Quality | **ESLint** 10 + **Prettier** 3.8, **Husky** + **lint-staged** pre-commit hooks |

## Setup & Run

```bash
cd client
pnpm install
pnpm dev
```

Open `http://localhost:5173` in your browser.

### Build & Preview

```bash
pnpm build        # TypeScript check + Vite production build
pnpm preview      # Serve production build locally
```

### Tests

```bash
pnpm test         # Run all 23 Playwright E2E tests
pnpm test:ui      # Interactive Playwright test UI
```

### Linting & Formatting

```bash
pnpm lint         # ESLint (TypeScript, React hooks, Prettier integration)
pnpm format       # Prettier (src/ directory)
```

> **Pre-commit hook** (Husky): Automatically runs `lint-staged` → `pnpm build` → `pnpm test` on every commit.

### Docker

```bash
cd client
docker build -t src-ecosystem .
docker run -p 8080:80 src-ecosystem
```

Open `http://localhost:8080`. The image uses a multi-stage build (Node 22 Alpine → Nginx Alpine) with gzip compression and SPA fallback routing.

### Deploy (Static Hosting)

The production build (`pnpm build`) outputs a static `dist/` folder that can be deployed to any static host:

- **Vercel**: `vercel --prod` (auto-detects Vite)
- **Netlify**: Set build command to `cd client && pnpm build`, publish directory to `client/dist`
- **Cloudflare Pages**: Same as Netlify
- **GitHub Pages**: Use `peaceiris/actions-gh-pages` action pointing to `client/dist`

> For SPA routing, ensure the host redirects all paths to `/index.html` (handled automatically by Vercel/Netlify; configured in `nginx.conf` for Docker).

## Project Structure

```
client/
├── public/
│   └── favicon.svg               # App favicon (logo.png embedded as SVG)
├── e2e/                          # Playwright E2E tests
│   ├── navigation.spec.ts        # 7 tests — routing, redirects, sidebar logo, Live badge
│   ├── dashboard.spec.ts         # 6 tests — stat cards, table, search, chart, refresh
│   ├── onboarding.spec.ts        # 4 tests — step wizard, validation, navigation
│   └── transaction.spec.ts       # 6 tests — form, modal open/close, feature cards
├── src/
│   ├── assets/
│   │   └── logo.png              # SRC Ecosystem logo
│   ├── components/
│   │   ├── layout.tsx            # Sidebar (desktop, collapsible) + TopNav (mobile)
│   │   ├── stat-card.tsx         # Reusable statistics card (memo-wrapped)
│   │   ├── transactions-table.tsx # Filterable/sortable table (memo-wrapped)
│   │   └── transaction-modal.tsx # Multi-state confirmation modal
│   ├── pages/
│   │   ├── dashboard.tsx         # Task 1 — Stats, chart, priority queue, transactions
│   │   ├── onboarding.tsx        # Task 2 — 4-step onboarding wizard
│   │   ├── api-data.tsx          # Task 3 — CoinGecko live market data
│   │   └── transaction.tsx       # Task 4 — Transfer form + modal
│   ├── stores/
│   │   ├── onboarding-store.ts   # Zustand + persist (IndexedDB)
│   │   └── transaction-store.ts  # Zustand + persist (IndexedDB)
│   ├── lib/utils.ts              # cn(), IndexedDB storage adapter, logger
│   ├── app.tsx                   # Root layout with sidebar + React Router
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind @theme tokens + glass/glow utilities
├── playwright.config.ts          # Playwright configuration
├── eslint.config.js              # ESLint flat config
├── .prettierrc                   # Prettier config
├── vite.config.ts                # Vite + Preact + Tailwind plugins
├── tsconfig.app.json             # TypeScript config
├── Dockerfile                    # Multi-stage build (Node → Nginx)
└── nginx.conf                    # SPA routing + gzip + asset caching
```

## Design Decisions

### Architecture

Each assessment task maps to a dedicated page component with its own route (`/`, `/onboarding`, `/api`, `/transaction`). Components are wrapped with `React.memo` and use `useCallback`/`useMemo` to minimize unnecessary re-renders.

### Layout — Sidebar + Top Nav

Desktop features a **collapsible sidebar** with icon-only mode (72px) and expanded mode (240px). Mobile uses a **top navigation bar** with a hamburger dropdown. This satisfies both the "sidebar navigation" and "top navigation bar" requirements while maintaining a clean mobile experience.

### State Management & Persistence

**Zustand** was chosen over Context/Redux for its minimal boilerplate and selector-based subscriptions. Each domain gets an isolated store with **IndexedDB persistence** via Zustand's `persist` middleware:

- `onboarding-store` — persists step, form data (8 fields), and submission status. Validation errors are transient (not persisted). Users can refresh mid-wizard without losing progress.
- `transaction-store` — persists last amount, wallet address, and network fee. Modal open/status state is transient.

Serialization uses **SuperJSON** through a custom `indexedDBStorage` adapter (`lib/utils.ts`) that wraps the IndexedDB API with `openDB` / `idbGet` / `idbSet` / `idbRemove` helpers. Data is stored under the `src-ecosystem` database, `zustand` object store.

### API Integration & Rate Limiting

**React Query** manages the CoinGecko API with:
- `refetchInterval: 60s` — automatic background polling
- `staleTime: 55s` — cached data served instantly
- HTTP 429 detection with exponential backoff (30s, 60s delays)
- `refetchOnWindowFocus: false` — prevents burst requests on tab switch
- Cached data remains visible during error/retry states

### Performance Optimizations

- `React.memo` on `StatCard`, `TransactionsTable`, `MiniSparkline`
- `useCallback` on all event handlers (search, sort, form inputs, refetch, sidebar toggle)
- `useMemo` on chart bar data, priority queue, feature cards, filtered/sorted table rows

### Theme & Visual Design

Dark glassmorphism aesthetic with purple (#a855f7) and cyan (#22d3ee) accent colors. Custom Tailwind v4 `@theme` tokens define the palette. Utility classes provide glass morphism (`glass`, `glass-strong`), glow effects (`glow-purple`, `glow-cyan`), gradient text, grid background, and animations (fade-in-up, float, shimmer, slide-up).

### Testing Strategy

23 Playwright E2E tests across 4 spec files verify all critical user flows: page navigation with React Router, dashboard widget rendering, onboarding form validation and step progression, and transaction modal state transitions. Tests run against the production build via `pnpm preview`.

### Code Quality

- **ESLint** with TypeScript, React hooks, and Prettier plugins
- **Prettier** for consistent formatting (double quotes, semicolons, 120 char width)
- **Husky pre-commit hook** runs lint-staged + build + full test suite
- Zero comments in source code — self-documenting component and variable names
