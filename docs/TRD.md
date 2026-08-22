# Technical Requirements Document

# MindEase — AI Mental Health Check-In Companion

| Document Meta | Value |
|---|---|
| Product | MindEase |
| Document | Technical Requirements Document (TRD) v1.0 |
| Status | Implementation-Ready |
| Derived From | MindEase PRD v1.0 (23 sections) |
| Prepared By | Manus AI |
| Technical Contact / Admin | jyotitiwari968538@gmail.com |
| Cost Constraint | Zero recurring infrastructure cost (all free tiers); documented exit paths |

---

## 1. Executive Summary & Technical Vision

MindEase is a free, always-available AI mental-wellness companion for students and general users in India. Technically, it is a **single full-stack monolith** built with **Next.js 14+ (App Router, TypeScript, Tailwind CSS)**, deployed on **Vercel's free (Hobby) tier** as an installable **PWA** that runs on any browser and installs like an app on Android. All backend logic lives in **Vercel serverless API routes** — there is no separate backend server, which eliminates an entire class of hosting cost and operational complexity.

The system rests on four external services, all free-tier: **Supabase** provides authentication (Google OAuth), the PostgreSQL database, and row-level security; **Google Gemini 2.5 Flash** powers the AI companion, check-in summaries, and mood analysis through direct REST calls with streaming; **Cloudinary** stores files users attach in chat (PDFs, documents, images) with CDN delivery; and **Resend** delivers a single operational email flow — the AI-assisted severity alert sent to the founder when a deleting account's chat history is classified as serious.

Three guiding engineering principles shape every decision in this document. First, **cost-zero until proven value**: every component must run on a free tier at the assumed MVP load of 1,000–10,000 users, with pre-defined upgrade paths that require configuration changes only, never re-architecture. Second, **privacy by architecture**: sensitive mental-health data is protected by database-level row-level security, server-side-only AI access, minimal retention windows (30-day raw check-in answers, 90-day chat messages), hard-deletion purges, and no third-party behavioral trackers. Third, **graceful degradation**: every external dependency has a documented fallback — quota exhaustion, timeouts, and offline states all produce calm, localized UI states rather than raw errors.

The single most distinctive technical feature is the **deletion-window severity pipeline**: when a user requests account deletion, their chat history is exported in-memory, classified by Gemini for severity, and — only if classified serious — an alert email with summary and message excerpts is sent to the founder before the automatic 72-hour purge proceeds. This pipeline runs fully server-side, stores no copy of the chats anywhere, and is the only path in the entire system where an individual's data is reviewed by a human.

## 2. High-Level System Architecture

**Architecture pattern:** Single monolith. Next.js serves the React frontend, renders static pages as React Server Components, and hosts every API route as a Vercel serverless function. The client talks to three external services exclusively through these server routes; the Gemini API key, Supabase service-role key, and Cloudinary API secret never reach the browser.

```mermaid
flowchart TB
    subgraph CLIENT["User Client — Web / Android PWA"]
        UI["Next.js React Frontend<br/>(App Router, Tailwind, next-intl)"]
        SW["Service Worker + IndexedDB<br/>(offline shell, read-only cache)"]
    end

    subgraph VERCEL["Vercel Free Tier (Hobby)"]
        SSR["React Server Components<br/>Static pages: Landing, Resources, Tools"]
        API["Serverless API Routes"]
        CHAT["/api/chat — streaming Gemini<br/>with file context"]
        CKIN["/api/checkins — scoring +<br/>AI summary"]
        DEL["/api/account/deletion* — request,<br/>cancel, severity pipeline"]
        CRON_SEC["CRON_SECRET-gated endpoints"]
    end

    GEMINI["Google Gemini 2.5 Flash<br/>(multimodal: text, image, PDF)"]
    SUPABASE["Supabase Free Tier"]
    AUTH["Supabase Auth — Google OAuth<br/>httpOnly cookie sessions"]
    PGDB[("PostgreSQL<br/>profiles, checkins, conversations,<br/>chat_messages, deletion_log,<br/>monitoring_events, resources")]
    RLS["Row-Level Security policies"]
    CLOUDINARY["Cloudinary Free Tier<br/>(CDN-hosted uploads:<br/>PDF / PNG / JPG / WEBP,<br/>20 MB cap)"]
    RESEND["Resend Free Tier<br/>severity alert email →<br/>jyotitiwari968538@gmail.com"]
    GHA["GitHub Actions<br/>CI/CD + daily cron jobs"]
    SENTRY["Sentry (free tier)<br/>error monitoring"]

    UI --> SSR
    UI --> API
    UI --- SW
    CHAT --> GEMINI
    DEL --> GEMINI
    API <-->|"service-role key<br/>(server only)"| PGDB
    PGDB --- RLS
    AUTH --- PGDB
    API -->|"signed upload signature"| CLOUDINARY
    UI -->|"direct upload via signed URL"| CLOUDINARY
    DEL --> RESEND
    GHA -->|"daily, signed"| CRON_SEC
    API -.-> SENTRY
```

**Request flows in plain terms.** A normal chat message flows: browser → `/api/chat` → Gemini (streaming) → tokens back to the browser → messages saved to Supabase asynchronously. An attachment flow: browser requests a signed upload signature from the server → uploads the file directly to Cloudinary → sends the Cloudinary URL to `/api/chat` → Gemini reads the file inline and replies. The deletion flow: browser submits the reason form → `/api/account/deletion` sets the 72-hour flags → daily GitHub Actions cron calls the severity endpoint → Gemini classifies → Resend emails only on "serious" → after 72 hours the purge endpoint hard-deletes everything.

## 3. Technology Stack & Justification

| Layer | Choice | Version | Justification |
|---|---|---|---|
| Frontend framework | Next.js (App Router) | 14+ | Single codebase serves pages and API routes; React Server Components keep the bundle light; de facto standard for Vercel deployments |
| Language | TypeScript | 5.x, strict mode | Type safety across the full stack; eliminates entire classes of runtime bugs; no `any` permitted |
| Styling | Tailwind CSS | 3.x/4.x | Utility-first, fast iteration, small production CSS via purging; design tokens in globals.css |
| i18n | next-intl | latest | Typed locale dictionaries, locale-aware routing, handles English + Hindi now and more languages in V2 without rework |
| Data fetching / cache | React Query (TanStack Query) | 5.x | Server-state caching for check-in history and chat lists; SWR revalidation for resources/tools; replaces the need for a global store |
| Local state | useState / useReducer + React Context | React 18+ | AuthContext for session; no Zustand/Redux — overkill at MVP scale |
| Database | Supabase (PostgreSQL) | 15+ | DB + auth + RLS in one free tier; Postgres is the safest long-term bet for relational, analytical-friendly data |
| Auth | Supabase Auth (Google OAuth) + auth-js | latest | One-tap Google sign-in; httpOnly secure cookie sessions on server; no password infrastructure to maintain |
| AI | Google Gemini 2.5 Flash (REST, streaming) | 2.5 Flash | Multimodal (text/image/PDF), generous free tier, fast first-token latency; direct REST avoids LangChain dependency weight |
| File storage | Cloudinary | free tier | CDN delivery across India, 25 GB storage/bandwidth free, image transforms free; signed uploads keep secrets server-side |
| Email | Resend | free tier | 100 emails/day free; trivial API from serverless functions; single-purpose (severity alerts only) |
| Hosting | Vercel Hobby | — | Zero cost; serverless API routes; preview deployments double as staging |
| Scheduling | GitHub Actions (workflows) | — | Fully free, reliable daily cron for purge/summarization/monitoring endpoints; avoids Vercel hobby cron limits |
| CI/CD | GitHub Actions + Vercel auto-deploy | — | Type-check, lint, Vitest, i18n completeness, Playwright smoke on preview; auto-deploy on merge to `main` |
| Error monitoring | Sentry | free tier | Browser + server error capture; included as standard engineering hygiene |
| PWA | manifest.json + hand-written Service Worker | — | Full control, minimal dependency; IndexedDB for offline read cache |
| Migration management | Supabase CLI with versioned migrations in Git | latest | Matches the founder's workflow of committing schema changes from the CLI with the AI agent |
| Rate limiting | Custom in-memory LRU limiter | — | Zero cost, zero dependencies; acceptable imprecision across Vercel's distributed instances at MVP scale |

**Explicitly excluded and why:** Redis (adds a paid/managed service for imprecise gain), microservices (operational overhead far beyond MVP needs), LangChain/Genkit (dependency bloat for direct REST that already works), Supabase Realtime (no multi-user feature needs it), client-side JWT-in-localStorage (inferior XSS posture vs. httpOnly cookies), and any product-analytics SaaS (would third-party sensitive-context events).

## 4. Database Schema & Data Models

**Engine:** Supabase PostgreSQL on the free Spark tier (500 MB, 50k MAU). **Security baseline:** `ENABLE ROW LEVEL SECURITY` on every table; all policies scoped to `auth.uid()` (users see only their own rows); the service-role key is used by server routes and cron endpoints only. **Migrations:** versioned via Supabase CLI (`supabase/migrations/*.sql`), committed to Git, applied to production with `supabase db push` — enabling the founder's CLI-driven workflow.

### 4.1 `profiles`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK, = auth user id | One row per user |
| `email` | TEXT | NOT NULL | From Google login |
| `display_name` | TEXT NULL | ≤ 40 chars | Optional |
| `avatar_initials` | TEXT NULL | 2 chars | Computed from name; no file storage |
| `preferred_language` | TEXT | NOT NULL, DEFAULT 'en', ∈ ('en','hi') | Drives UI + AI language |
| `onboarding_completed` | BOOLEAN | DEFAULT false | Gates post-login onboarding |
| `baseline_wellbeing_index` | SMALLINT NULL | 0–100 | Initial assessment result |
| `deletion_requested` | BOOLEAN | DEFAULT false | |
| `deletion_scheduled_at` | TIMESTAMPTZ NULL | ≥ now() + 72 h when set | Server-computed only |
| `deletion_cancelled_at` | TIMESTAMPTZ NULL | | Clears the pending state |
| `deletion_severity` | TEXT NULL | ∈ ('none','serious','uncertain') | Severity pipeline result |
| `deletion_alert_sent` | BOOLEAN | DEFAULT false | Idempotency flag for the email |
| `notification_opt_out` | BOOLEAN | DEFAULT false | |
| `created_at`, `updated_at` | TIMESTAMPTZ | DEFAULT now() | |

**Indexes:** `CREATE INDEX idx_profiles_deletion ON profiles (deletion_requested, deletion_scheduled_at) WHERE deletion_requested = true;`

Example: `(550e8400-…, 'a…@gmail.com', NULL, 'A', 'hi', true, 58, false, NULL, NULL, NULL, false, false, …)`

### 4.2 `checkins`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `user_id` | UUID | FK → profiles.id | |
| `type` | TEXT | ∈ ('initial','periodic') | |
| `wellbeing_index` | SMALLINT | 0–100, server-computed | Never trusted from client |
| `answers` | JSONB | question-id → answer map | Raw answers; purged after 30 days |
| `summary` | TEXT NULL | ≤ 2,000 chars | Compressed retained summary |
| `ai_summary` | TEXT NULL | localized | AI-generated narrative |
| `crisis_flag` | BOOLEAN | DEFAULT false | Post-processing detection |
| `language` | TEXT | snapshot at creation | |
| `created_at` | TIMESTAMPTZ | | |

**Indexes:** `idx_checkins_user (user_id, created_at DESC)`; `idx_checkins_crisis (user_id) WHERE crisis_flag = true`.

**Retention rule:** A daily cron job compresses answers older than 30 days into `summary` (one-sentence emotional-state gist, non-identifying where possible) and `DELETE`s the `answers` JSONB value. Full answers are gone after 30 days by design.

Example: `(…, userA, 'periodic', 41, {"q_mood":2,"q_sleep":1}, 'User reported heavy exam pressure with poor sleep', 'It sounds like exam pressure has been heavy…', false, 'hi', …)`

### 4.3 `conversations`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `user_id` | UUID | FK → profiles.id | |
| `title` | TEXT NULL | ≤ 100 chars | AI-generated from first message |
| `language` | TEXT | | Frozen at creation |
| `created_at`, `last_message_at` | TIMESTAMPTZ | | |

### 4.4 `chat_messages`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `conversation_id` | UUID | FK → conversations.id | |
| `role` | TEXT | ∈ ('user','assistant') | |
| `content` | TEXT | ≤ 8,000 chars | May reference Cloudinary URLs |
| `attachment_url` | TEXT NULL | Cloudinary secure URL | Image/PDF attached to this message |
| `attachment_type` | TEXT NULL | ∈ ('image','pdf','document') | |
| `created_at` | TIMESTAMPTZ | | |

**Indexes:** `idx_messages_conv (conversation_id, created_at)`. **Retention rule:** daily cron deletes messages with `created_at < now() - 90 days`.

### 4.5 `deletion_log`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `user_id` | UUID | | |
| `reason` | TEXT NULL | ≤ 2,000 chars | From the deletion form |
| `requested_at`, `cancelled_at`, `purged_at` | TIMESTAMPTZ NULL | | Full lifecycle audit |

### 4.6 `monitoring_events`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `user_id` | UUID | | Account in deletion window |
| `signal_type` | TEXT | ∈ ('login','resource_tap','crisis_flag','negative_sentiment') | Coarse signals only — never full message content |
| `detail` | JSONB NULL | minimal | |
| `created_at` | TIMESTAMPTZ | | Purged with the account |

### 4.7 `resources`

Static directory: `id`, `category` ∈ ('helpline','chat_support','organization'), `name_key`, `description_key`, `phone` NULLABLE, `hours_key`, `url` NULLABLE, `display_order`, `active` BOOLEAN. Admin-managed via Supabase Table Editor; changes picked up through SWR revalidation.

### 4.8 Relationships & Integrity Rules

`profiles` 1:N `checkins`, 1:N `conversations`, 1:N `deletion_log`, 1:N `monitoring_events`; `conversations` 1:N `chat_messages`. Foreign keys use `ON DELETE RESTRICT` — **no database CASCADE**, because every deletion is executed explicitly by the purge cron job (which also deletes the Supabase Auth identity) and must remain fully auditable in `deletion_log`. Deletion is a hard delete: rows are removed, not merely flagged.

### 4.9 Schema Change Workflow (founder + AI agent)

The founder edits schema through the Supabase CLI connected locally, then commits: `supabase migration new <name>` generates the migration, the AI agent populates the SQL, `supabase db push` applies it to production, and Git history preserves the full schema evolution. This satisfies the founder's requirement of committing CLI-driven changes with an AI agent while keeping production schema versioned and reviewable.

## 5. API Specifications

All routes are Next.js Route Handlers under `src/app/api/`. Authentication is enforced by a shared `withSession()` middleware that validates the Supabase session from the httpOnly cookie; unauthenticated calls receive `401 {"error":"unauthenticated"}`. All responses are JSON except streaming chat (NDJSON/SSE). Rate limits return calm, localized `429` messages.

### 5.1 Endpoint Catalog

**A1 — `POST /api/chat`** — Stream the AI companion response.

| Aspect | Specification |
|---|---|
| Request | `{ conversation_id: uuid, messages: [{role, content}], attachment?: {url, type}, language }` |
| Auth / Limits | Session required; 30 req/min/user; 500 messages/day/user |
| Response | Stream: `{type:'token', content}` chunks, then `{type:'done'}`; errors as JSON |
| Server behavior | Validates message schema + lengths; saves user message; builds Gemini payload (system prompt by language + last 10 messages + compressed recent check-in summary ~200 tokens + attachment via Cloudinary URL or inline bytes); enables Gemini safety settings (MEDIUM on harassment/dangerous/sexual/hate); streams tokens back and saves assistant messages async; runs crisis post-processing on each incoming user message and injects the crisis card if triggered |
| Validation | `content` ≤ 8,000 chars; `language` ∈ supported; attachment URL must be a valid signed Cloudinary URL owned by this user |

**A2 — `POST /api/upload-signature`** — Issue a Cloudinary signed-upload signature for chat attachments.

| Aspect | Specification |
|---|---|
| Request | `{ resource_type: 'auto' }` (implicit) |
| Auth / Limits | Session required; 20 req/min/user |
| Response | `{ signature, api_key, cloud_name, timestamp, folder, max_file_size: 20_971_520 }` |
| Server behavior | Signs parameters with `CLOUDINARY_API_SECRET`; folder namespaced per user id (`mindease/{user_id}/`); expiration 10 minutes |
| Validation | Only authenticated users; allowed formats enforced at Cloudinary transformation level (PDF/PNG/JPG/JPEG/WEBP) |

**A3 — `GET /api/conversations` / `POST /api/conversations` / `DELETE /api/conversations/:id`** — List, create, delete conversations.

| Aspect | Specification |
|---|---|
| GET Request | query `limit` (≤50), `offset` | Response `{ conversations: [{id,title,last_message_preview,last_message_at,attachment_count}], total }` |
| POST Request | `{ language }` → `{ id }` |
| DELETE | Ownership-checked; deletes conversation + all messages; 404 if missing |

**A4 — `POST /api/checkins` / `GET /api/checkins`** — Submit and list check-ins.

| Aspect | Specification |
|---|---|
| POST Request | `{ type, answers: {question_id: value} }` — answers validated server-side against the versioned question bank JSON; values out of range are rejected with field-level errors |
| POST Response | `{ id, wellbeing_index, ai_summary, trend: {chart: [{date, index}], observation} }` — `wellbeing_index` is **always** computed server-side from the stored question bank weights |
| GET Response | `{ checkins: [{id,type,wellbeing_index,ai_summary,summary,created_at}] }` — raw `answers` excluded from list view |
| Limits | 10 check-ins/hour/user |

**A5 — `POST /api/account/deletion`** — Request account deletion (the form-based flow, not one-click).

| Aspect | Specification |
|---|---|
| Request | `{ reason }` — required, 10–2,000 chars |
| Response | `{ deletion_scheduled_at, window_hours: 72 }` |
| Server behavior | Idempotent; sets `deletion_requested=true`, `deletion_scheduled_at = now() + 72h`; inserts `deletion_log` row; response deliberately reveals nothing about monitoring or severity analysis |
| Errors | 409 with info toast if already requested |

**A6 — `POST /api/account/deletion/cancel`** — Cancel pending deletion.

| Aspect | Specification |
|---|---|
| Request | `{}` | Response `{ cancelled_at }` |
| Server behavior | Clears flags, sets `deletion_cancelled_at`; 404 if nothing pending |

**A7 — `POST /api/account/deletion/severity` (CRON_SECRET)** — The severity pipeline, called by the daily GitHub Actions cron for all accounts in the deletion window.

| Aspect | Specification |
|---|---|
| Request | none (cron-secret signed) |
| Per-user flow (in-memory only) | 1) Export the user's chat messages + check-in summaries from Supabase into a plain object in server memory. 2) Call Gemini with a fixed classification prompt: analyze the exported history for severe-distress/self-harm indicators; respond with strict JSON `{severity: 'serious' \| 'minor', rationale, key_excerpts: string[]}` — excerpts limited to the 2–3 most relevant messages, ≤ 500 chars each. 3) If `severity === 'serious'`: write `deletion_severity`, mark `deletion_alert_sent=true`, and send the Resend email (subject: *"MindEase — serious deletion alert: {user email}"*; body: severity rationale + excerpts + link to the Supabase dashboard row for full context during the remaining window). If not serious: no email, no further action. 4) Discard the in-memory export immediately. |
| Constraints | Never writes the export to Cloudinary, the DB, or logs; API logs redact this route's bodies; the AI output is advisory — no automated intervention occurs |
| Limits | Processes up to all due accounts; per-run timeout awareness (batch of 50 users/cron run, multiple runs if needed) |

**A8 — `POST /api/data/purge` (CRON_SECRET)** — Hard-purge accounts whose 72-hour window has elapsed.

| Aspect | Specification |
|---|---|
| Behavior | For each due user: `DELETE` rows in `chat_messages`, `conversations`, `checkins`, `deletion_log`, `monitoring_events`, `profiles`; call Supabase Admin API to delete the auth identity; Cloudinary: bulk-delete the user's folder (`/mindease/{user_id}/`); set `purged_at` before deletion (audit copy kept in a founder-only `purge_archive` summary table with counts only — no content) |
| Properties | Idempotent and re-runnable; failures retry with backoff and email the founder |

**A9 — `GET /api/monitoring/pass` (CRON_SECRET)** — Silent 3-day well-being pass for accounts in the deletion window.

| Aspect | Specification |
|---|---|
| Behavior | Records coarse signals only (login timestamps, resource taps, crisis flags, coarse negative-sentiment flags) into `monitoring_events`; never stores message content; data is deleted with the account purge |
| Governance | Documented decision flagged for DPDP legal review; outputs feed no automated action in MVP |

**A10 — `GET /api/resources`** — Public, localized resources directory. `?language=en|hi` → `{ categories: [...] }`. Public; SWR-cached 1 hour in the route handler.

**A11 — `GET|PATCH /api/profile`** — Read/update minimal profile (display name, language). PATCH allowlists fields; language ∈ ('en','hi').

**A12 — `GET /api/account/export`** — "Download my data". Aggregates the user's profile, check-ins (with summaries), and conversation transcripts into a single JSON document returned as a download. Auth-gated, own data only.

**A13 — `POST /api/analytics/event`** — Anonymous event ingestion. Allowlisted event names only (signup_completed, checkin_completed, chat_started, crisis_resource_tapped, deletion_requested, …); server strips any accidental PII; 60/min/IP.

### 5.2 Cross-Cutting API Rules

Every route: validates input server-side (never trusts client values for computed fields), returns localized error messages, logs structured events without request bodies on sensitive routes, and enforces RLS-equivalent ownership checks in code (defense in depth with the database policies).

## 6. Infrastructure, Deployment & CI/CD Strategy

**Environments.** Two: `development` (local via `next dev`, plus Vercel preview deployments on every PR — previews act as the de facto staging environment) and `production` (the `main` branch, auto-deployed by Vercel). No dedicated staging environment until the team grows beyond one developer.

**Repository & branching.** GitHub monorepo `mindease/` with `main` as the single source of truth, PR-based workflow (`feature/*` → PR → preview deploy → review → merge). Protected `main`: PRs require CI green.

**CI/CD pipeline (GitHub Actions, all free).** On every pull request: `pnpm typecheck`, `pnpm lint`, Vitest unit suite (well-being index math, crisis post-processing rules, i18n completeness — every key present in every language, rate limiter, deletion-window arithmetic), then a Playwright smoke suite against the Vercel preview URL (sign-in → onboarding → check-in → chat send → delete conversation → request deletion → cancel). On merge to `main`: Vercel auto-deploys production. Separate cron workflows run daily at 03:00 IST: (1) call `/api/data/purge` for due accounts, (2) call `/api/account/deletion/severity`, (3) call `/api/monitoring/pass`, (4) call a summarization endpoint that compresses 30-day-old check-in answers into summaries. All cron calls carry `Authorization: Bearer ${{ secrets.CRON_SECRET }}`.

**Environment variables (Vercel dashboard; repo holds only `.env.example`).**

| Variable | Scope | Secret? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client + server | No (anon key is public by design) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server only | **Yes** |
| `GEMINI_API_KEY` | Server only | **Yes** |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Server only | **Yes** |
| `RESEND_API_KEY` | Server only | **Yes** |
| `CRON_SECRET` | Server only | **Yes** |
| `ADMIN_EMAILS` | Server only | No (comma-separated founder emails) |
| `SENTRY_DSN` | Client + server | No |

**Migration workflow.** Schema lives in `supabase/migrations/*.sql`, versioned in Git. The founder connects the Supabase CLI locally, and schema changes are committed with the AI agent per Section 4.9; `supabase db push` applies to production. Backups: Supabase free-tier automated daily backups (7-day retention) suffice for MVP.

**Monitoring.** Sentry (free tier) wired to both client (`@sentry/nextjs`) and API routes captures crashes and unhandled errors; Supabase's dashboard plus a weekly manual check of Gemini/Cloudinary usage dashboards complete the operational picture. A simple usage-alert cron emails the founder when Gemini quota hits 80% or Cloudinary bandwidth hits 80% of monthly allowance.

## 7. Security, Auth & Compliance Requirements

**Authentication.** Google OAuth via Supabase Auth; account creation is passive (first login creates the profile row). Sessions use httpOnly, Secure, SameSite=Strict cookies issued by `createServerClient` — immune to XSS token theft and CSRF by construction. Sign-out clears the cookie server-side. The only OAuth provider is Google; no email/password paths exist to phish.

**Authorization.** Two roles: `user` (every authenticated person — RLS-scoped to own rows only) and `admin` (founder Gmail allowlisted via `ADMIN_EMAILS`, checked in middleware). RLS is the enforcement floor: even a buggy API route cannot leak user A's data to user B, because Postgres rejects the query. Admin routes are aggregate-only (`/admin/stats`), with exactly one exception: the deletion severity pipeline (A7), the approved single exception where an individual's data is processed for human review.

**Data protection.** Encryption at rest (Supabase default) and TLS everywhere; Gemini calls server-side only; the service-role key never ships to the client. Uploads to Cloudinary use short-lived signed signatures (10-minute expiry, user-namespaced folders, 20 MB cap, PDF/PNG/JPG/WEBP only). The severity export exists in server memory for seconds and is never persisted. API logging explicitly redacts the bodies of `/api/chat`, `/api/checkins`, and `/api/account/deletion/severity`.

**Content safety.** Gemini safety settings block harassment/dangerous/sexual/hate at MEDIUM threshold. Self-harm content is *not* left to the model's filter (which can terminate calls mid-crisis); a post-processing pass on incoming user messages detects distress signals and triggers the empathetic safety response plus the crisis card regardless of the model's filter behavior. Abusive input receives one firm boundary response; rate limits and the 500/day cap curb abuse at the infrastructure layer.

**Compliance scope.** India's **DPDP Act 2023** governs: consent is captured at signup via the Privacy Policy acceptance; the privacy notice covers processing purposes (wellness support, deletion-window well-being assessment); deletion honoring is mechanically enforced by the 72-hour purge; minors' data invokes parental-rights provisions that the Privacy Policy must address. GDPR/HIPAA are out of scope (non-EU, non-clinical, non-US). The silent deletion-window monitoring and the severity-analysis email are deliberate, documented product decisions that **require independent legal review before public launch**; mitigations are coarse signals only, short retention, no automated action, and summary-plus-excerpt-only email content.

**GDPR-style data rights (built proactively):** right to access (A12 export), right to erasure (deletion flow), right to rectification (profile PATCH), right to object (notification opt-out).

## 8. Performance, Scalability & Caching Strategy

**Load assumption.** 1,000 → 10,000 users over the first 3–6 months. Free-tier headroom at 10k MAU: Supabase (50k MAU ceiling), Vercel Hobby (100 GB-hr), Gemini free tier (thousands of chats/month), Cloudinary (25 GB bandwidth/month).

**Caching layers (no Redis, zero cost):**

| Layer | Mechanism | Content | TTL |
|---|---|---|---|
| Browser HTTP | Service Worker app-shell cache | Static assets, manifest, i18n dictionaries | Until redeploy |
| Browser state | IndexedDB | Read-only copies of past chats/check-ins for offline reading | Mirrors server retention |
| React Query | In-memory cache + SWR background revalidation | Check-in history, chat lists | 5 min / on-focus |
| Route handler | `cache-control: s-maxage=3600, stale-while-revalidate` | Resources directory, coping tools, question bank | 1 h |
| Gemini context | Server-side compression | Recent check-ins summarized to ~200 tokens per chat call | Per request |

**Database performance.** Indexes per Section 4 (`user_id`/`created_at` on check-ins, `(conversation_id, created_at)` on messages, partial index on deletion flags). Cron jobs query only the tiny flagged slices. The 90-day chat purge and 30-day answer compression keep table sizes bounded; monthly DB-size reports flag when the 500 MB ceiling approaches (expected: not for years at assumed load).

**Latency contracts.** Page loads: app shell < 2 s on 4G (PWA target). Chat first token: 1–2 s typical, full response < 8 s, enforced by streaming within Vercel's 10 s serverless limit; document-heavy chats show a "Reading your file…" state. Check-in results: < 3 s including AI summary. Upload signature issuance: < 300 ms; the direct-to-Cloudinary upload then proceeds client-side, bypassing the serverless timeout entirely.

**Scalability exit path (configuration changes only, no re-architecture):** Supabase Pro ($25/mo) at DB/MAU pressure; Vercel Pro ($20/mo) at serverless-hour pressure; Gemini paid tier at quota pressure; Cloudinary paid at bandwidth pressure. Each upgrade is an account-setting change; the architecture (monolith + serverless + managed services) remains identical.

## 9. Testing Strategy

**Unit tests (Vitest, run in CI on every PR).** Pure-logic modules get full coverage: the well-being index computation against the question bank weights; the crisis post-processing rules (positive and negative fixtures, including the "crisis card must fire even when Gemini blocks the call" case); i18n completeness (every key in every language dictionary); the rate limiter's token bucket math; and the 72-hour deletion window arithmetic (request → cancel → expire → purge).

**Integration tests (Vitest + a local Supabase branch).** API routes exercised against a branch database via Supabase CLI: check-in submission computes the index server-side; ownership enforcement (user A cannot read user B's rows even with a valid session); the severity pipeline mocks Gemini and Resend and asserts the email is sent only on `serious` and never otherwise; the purge endpoint asserts idempotency when run twice.

**End-to-end tests (Playwright, run against Vercel preview deployments in CI).** Smoke scenarios: Google sign-in → language selection → onboarding assessment → dashboard renders mood snapshot; complete periodic check-in → results with chart; chat send → streamed response → message persists in list; attach an image in chat → AI references it in the reply; request deletion → banner appears → cancel → banner gone; full lifecycle deletion (with mocked cron trigger) → re-login yields a clean profile. Accessibility checks (keyboard-only navigation to every feature, visible focus rings) are part of the same suite.

**Load tests.** Deferred to pre-V2; at MVP scale, the rate limiter caps (30/min chat, 500/day) is itself the load test. Before any public launch or viral moment, run k6 against the preview deployment targeting `/api/chat` at 50 concurrent users for 10 minutes and confirm p95 first-token < 3 s and zero 5xx.

**What is not tested:** real Gemini calls (the route is mocked — paid tokens are not burned in CI), and Cloudinary live uploads in CI (mocked; a quarterly manual upload smoke test suffices).

## 10. Technical Risks, Dependencies & Mitigation Strategies

| # | Risk / Dependency | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | **Gemini API downtime or degradation** (single point of failure for chat) | Medium | High | Check-ins, history, resources, tools remain fully functional; chat UI degrades to "companion is resting" with coping tools + retry; alert email to founder |
| 2 | **Gemini free-tier quota exhaustion** | Medium (grows with users) | High | Usage-alert cron at 80%; context-budgeted prompts (~1k tokens/request); per-user caps; graceful degraded state; exit path to paid tier (config-only) |
| 3 | **Vercel Hobby serverless 10 s timeout** on heavy document chats | Low-Medium | Medium | 20 MB upload cap; "Reading your file…" state; streaming starts within budget; fallback retry UI; exit to Pro ($20/mo) |
| 4 | **In-memory rate limiter imprecision** across Vercel's distributed instances | Medium | Low | Over-provisioned limits (30/min, 500/day) absorb per-instance drift; Google login blocks anonymous bot abuse; per-user DB message counters as secondary guard on `/api/chat` |
| 5 | **Cloudinary bandwidth/transform limits** | Low | Medium | 20 MB cap, format allowlist, monthly usage alert; direct signed uploads bypass server timeout; fallback gracefully rejects oversized files |
| 6 | **Supabase free-tier project pause** after inactivity | Low | Medium | Daily active use prevents pause; wake-on-request ~2 min cold start documented; exit to Pro |
| 7 | **DPDP Act exposure from silent deletion-window monitoring & severity email** | High (regulatory) | High | Coarse signals only, short retention, no automated action, legal review before launch, Privacy Policy disclosure; founder email contains excerpts only |
| 8 | **AI severity misclassification** (false positive spamming founder; false negative missing real crisis) | Medium | Medium | Strict JSON schema validation on the classification output; uncertain cases treated as `minor` (no email); the pipeline is advisory — founder reviews, never auto-intervenes; prompt tuning round after first 100 real cases |
| 9 | **Abuse/bot spam of the AI** | Medium | Medium | Google login gating, 30/min + 500/day caps, RLS, no anonymous endpoints producing AI output |
| 10 | **Data loss** (browser cache corruption, purge bugs) | Low | Medium | Supabase is the single source of truth; IndexedDB is read-only cache; purge job idempotent + audited + failure-alerts; Supabase 7-day backups |
| 11 | **Dependency drift** (free-tier plan changes by vendors) | Medium | Low | Quarterly review of all four vendor plans; exit paths documented per Section 8; no vendor lock-in beyond Supabase (Postgres is portable) |

**Dependency inventory:** Google Identity, Supabase, Gemini, Cloudinary, Resend, Vercel, GitHub — all free-tier, all with paid exits; none architecturally irreplaceable except Supabase (replaceable with effort, since schema is standard Postgres).

## 11. Future Technical Roadmap (V2)

The roadmap preserves the zero-cost posture while each item is scoped to a concrete trigger. **Native Android distribution:** wrap the PWA in a TWA (Trusted Web Activity) via PWABuilder and publish to Google Play (~$25 one-time) — no re-architecture. **Push notifications & engagement:** Firebase Cloud Messaging for opt-in gentle check-in reminders and streaks, gated on retention data from MVP analytics. **Language expansion:** Tamil, Telugu, Kannada, Marathi, Bengali — each adds an i18n dictionary, prompt variant, and question-bank translation; architecture unchanged. **Signed direct Cloudinary uploads at scale:** switch the upload flow from server-routed to browser-direct signed uploads with a per-user quota, if attachment volume grows. **Redis-backed rate limiting:** promote the limiter to `upstash/ratelimit` (free Redis plan) once distributed-instance imprecision matters. **Formal staging environment & team workflow:** Supabase branch environments + dedicated staging deploy when a second developer joins. **Journaling module:** encrypted-at-rest notes with user-owned key derivation; requires an encryption-at-application-layer design, not just Supabase defaults. **Institutional analytics:** aggregate-only dashboards for school pilots, requiring a separate governance layer (never individual-level data). **Wearable/passive signals:** consent-gated integrations (Google Fit) feeding the well-being index as additional features. **Cost automation:** usage-threshold checks that email the founder when a paid-tier upgrade becomes economically justified, with the upgrade itself documented as a half-hour configuration task.

---

## Appendix A — Folder Structure

```
mindease/
├── supabase/
│   └── migrations/          # versioned SQL (CLI + AI-agent workflow)
├── src/
│   ├── app/                 # routes: (public)/, home, check-ins, chat,
│   │   ├── api/             # chat, upload-signature, conversations, checkins,
│   │   │                    # profile, account/{deletion,deletion/severity,deletion/cancel,export},
│   │   │                    # data/purge, monitoring/pass, resources, analytics/event
│   │   └── (routes)/        # onboarding, tools, resources, settings, admin
│   ├── components/          # ui/, chat/, checkin/, resources/
│   ├── lib/
│   │   ├── prompts/         # en.ts, hi.ts system prompts (+ severity prompt)
│   │   ├── questions/       # v1.json question bank (server-validated)
│   │   ├── tools/           # coping tools content
│   │   ├── safety.ts        # crisis post-processing
│   │   ├── rateLimit.ts     # in-memory LRU limiter
│   │   └── i18n helpers
│   └── styles/globals.css   # design tokens
├── public/                  # manifest.json, icons
├── sw.ts                    # service worker
├── .github/workflows/       # ci.yml, cron-daily.yml
└── playwright/              # smoke suite
```

## Appendix B — Environment Variable Summary

See Section 6. Client-visible variables are prefixed `NEXT_PUBLIC_`; every secret (`SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `CLOUDINARY_API_SECRET`, `RESEND_API_KEY`, `CRON_SECRET`) exists in the Vercel dashboard only and is referenced exclusively in server code.

## Appendix C — Key Defaults for the AI Coding Agent

When an AI coding agent implements this TRD (Claude Code, Cursor, Codex, Replit), follow Section 21 of the companion PRD for build order and coding standards, and treat the following as hard rules: (1) no Gemini/Cloudinary/Supabase service keys in any client code; (2) `wellbeing_index` is always server-computed; (3) every UI string goes through next-intl; (4) RLS policies ship in the same PR as the tables they protect; (5) the severity pipeline (A7) may never persist the chat export anywhere; (6) all deletions are hard deletes executed by the purge job, never DB CASCADE; (7) graceful degraded states for every external failure — never raw errors in the UI.

---

*Prepared by Manus AI — Technical Requirements Document for MindEase, v1.0. Companion document: MindEase PRD v1.0. Items flagged for legal review (deletion-window monitoring, severity email) must be cleared before public launch.*
