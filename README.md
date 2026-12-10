# COMPUTING & BEYOND

**Moore's Law & Server Energy Efficiency** — Grade 11 Programming & AI Research Monograph (2026–2027).

## Architecture Overview

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS v4 + Recharts (`src/`)
- **Backend Server**: Express (`server.ts`) serving Vite in development and static assets in production
- **Persistence**:
  - **Field Survey & CMS State**: Dual persistence across PostgreSQL (Drizzle ORM in `src/db/`) and Firebase Firestore (`src/lib/dataService.ts`, `firestore.rules`)
  - **Admin Authentication**: Firebase Auth (`src/contexts/AuthContext.tsx`, `src/middleware/auth.ts`)

## Project Structure

```
├── public/
│   ├── assets/aistudio/     # Team member portraits
│   └── images/              # Scientific plates and technical figures
├── src/
│   ├── components/          # Shared editorial UI, charts, diagrams, navigation
│   ├── contexts/            # AppContext (i18n, theme, CMS state) & AuthContext
│   ├── data/                # Research tables, timelines, benchmarks, references
│   ├── db/                  # Drizzle schema, PostgreSQL pool, CMS & survey queries
│   ├── lib/                 # Firebase client/admin init & unified dataService
│   ├── middleware/          # Firebase ID token verification middleware
│   └── pages/               # Home, 5 research chapters, References, Team, Admin Studio
├── server.ts                # Express server & API routes
├── firestore.rules          # Firestore security rules
├── firebase-blueprint.json  # Firestore schema blueprint
└── vite.config.ts           # Vite & Tailwind CSS configuration
```

## Scripts

- `npm run dev` — Start Express + Vite dev server on port 3000
- `npm run build` — Build production client bundle to `dist/`
- `npm run start` — Serve production build with `node server.ts`
- `npm run lint` — Type-check project with `tsc --noEmit`
