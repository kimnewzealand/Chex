# Chex

A compliance monitoring checklist and tool.

## Architecture

**Stack:** Next.js 16 (App Router), pnpm, Tailwind CSS v4, Playwright

### Routes

| Route                   | Page                                        |
| ----------------------- | ------------------------------------------- |
| `/`                     | Landing page                                |
| `/checklist`          | checklist dashboard                       |
| `/api/checklist`      | API — list / create checklist             |
| `/api/checklist/[id]` | API — update / delete checklist and finds |

### Storage

The app uses two backends, selected automatically based on the environment:

| Environment         | Backend                  | Persistence                              |
| ------------------- | ------------------------ | ---------------------------------------- |
| Local dev           | `localStorage` (browser) | Survives page reloads, scoped to browser |
| Vercel (production) | In-memory API store      | Resets on cold start — **placeholder**   |

Detection is automatic: `NEXT_PUBLIC_VERCEL_ENV` is set by Vercel during builds. In its absence, localStorage is used.

### API Placeholder

The API routes (`/api/checklist`) store data in a module-level array. On Vercel's serverless infrastructure, this data is lost when the function cold starts. Replace `app/api/checklist/store.ts` with a real database (Vercel KV, Supabase, etc.) and a file upload service (S3, R2) for production use.

### Key notes

- Images are stored as base64 data URLs — capped at 3MB to stay under Vercel's 5MB request body limit
- All pages are statically rendered; data fetching happens client-side via `useEffect`
- Community checklist are hardcoded in `lib/mock-data.ts` (public domain imagery from Unsplash)
