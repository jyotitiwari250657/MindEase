# Product Requirements Document

# MindEase — Student Mental Health Early Check-In Companion Integrated with AI

| Document Meta | Value |
|---|---|
| Product Name | MindEase |
| Version | 1.1 (MVP) — updated to align with TRD v1.0 |
| Companion Document | MindEase_TRD.md v1.0 (new decisions ratified during the TRD discovery interview) |
| Status | Implementation-Ready |
| Platform Scope | Web app + installable PWA (Android-capable) |
| Primary Market | India (global-accessible) |
| Pricing Model | 100% free for all users |
| Target AI Model | Google Gemini 2.5 Flash |
| Database | Supabase (free tier) |
| Hosting | Vercel (free tier) |

---

## 1. App Overview

- **App name:** MindEase
- **One-line description:** A free, always-available AI mental-wellness companion that checks in on users, understands their mood, and offers safe, supportive guidance — with curated Indian mental-health resources.
- **Problem it solves:** Students and young people rarely get early warning about their own mental-health decline, and in India professional mental-health support is stigmatized, expensive, or simply hard to find. There is no free, private, always-on first touchpoint that helps a person notice early signs of stress, anxiety, or depression and connect them to appropriate help.
- **Target users:** Everyone, with primary emphasis on students (school and college, roughly ages 13–25) in India. The platform treats every user equally regardless of age, background, or status; no user segment receives a lesser experience.
- **Core value proposition:** A judgment-free, 24×7 AI companion that performs early emotional check-ins, detects mood trends over time, suggests safe coping strategies, and connects users to free Indian mental-health support services — all anonymously enough to feel safe, and free enough to be accessible to anyone.

## 2. Goals & Success Criteria

**Primary goals:**

1. Provide every user with a safe, private, always-available first touchpoint for mental well-being support at zero cost.
2. Enable early detection of declining mental health through regular check-ins and AI mood trend analysis, before problems escalate.
3. Bridge users to real help by surfacing free Indian mental-health support organizations and helplines at the right moment.

**Secondary goals:**

1. Build user trust through minimal data collection, transparent practices, and a robust account/data deletion mechanism.
2. Serve users in their preferred language (at minimum English and Hindi), making support accessible across India's linguistic diversity.
3. Validate product-market fit with the MVP so that crisis-escalation features (counselor/parent notification) can be designed and added in a later phase with proper consent frameworks.

**Success metrics:**

| Metric | Target (first 3 months) |
|---|---|
| Weekly active users (WAU) | 1,000 |
| Check-in completion rate (users who start a check-in and finish) | ≥ 85% |
| 7-day retention after first check-in | ≥ 30% |
| Median time-to-first-check-in after signup | < 2 minutes |
| Crisis resource taps (opens/calls from resources page) | Tracked; trending upward |
| Completed check-ins per active user per week | ≥ 4 |

## 3. MVP Scope

**What changed since v1.0 (ratified during the TRD discovery interview):** (1) AI chat now supports file attachments — users can upload PDFs, documents, and images, stored on Cloudinary (free tier) with a 20 MB cap; the AI reads them via Gemini 2.5 Flash's multimodal understanding. (2) Check-in raw answers are retained for only 30 days, after which they are compressed into a short summary and the detail is deleted. (3) New user-facing feature: "Download my data" export (JSON). (4) New founder-facing feature: AI severity analysis at account deletion — if a deleting user's chat history is classified as serious, an email alert is sent to the founder; otherwise the account deletes automatically after 72 hours with no action. (5) Tech stack fixed: monolithic Next.js app on Vercel Hobby, Supabase CLI versioned migrations, Resend for email, GitHub Actions cron, in-memory rate limiting (30 req/min chat, 500 messages/day cap). See the companion TRD for the full technical specification.

**Included in MVP:**

- Google Sign-In authentication (minimal profile: display name optional, avatar optional).
- First-launch experience: warm welcome + AI-guided initial mood assessment that identifies the user's current mood.
- Language selection at first login; the entire UI and all AI conversation localize to the chosen language (English, Hindi supported at launch; architecture allows adding more languages).
- Periodic emotional check-ins: guided mood/stress questionnaires that the user initiates, with an optional gentle in-app reminder prompt.
- 24×7 AI companion chat powered by Gemini 2.5 Flash: empathetic, non-clinical conversation, mood trend insights, and safe coping suggestions (breathing exercises, journaling prompts, sleep hygiene, study-stress techniques).
- Mood trend analysis: the AI (plus simple client/server-side aggregation of check-in scores) highlights recent mood patterns in the check-in results view.
- Resources page: curated directory of free Indian mental-health support organizations and national helplines (e.g., Kiran 1800-599-0019, Vandrevala Foundation, iCall, AASRA, Tele-MANAS 14416) with tap-to-call and one-tap external links.
- Chat history persisted in Supabase, with in-app chat history view and per-conversation delete; chat messages are auto-purged after 90 days.
- Account deletion request flow: user submits a deletion request form, receives confirmation that deletion will complete within 72 hours, and can cancel within that window. Two backend processes run during this window, both invisible to the user: (a) an **AI severity-analysis pipeline** — the user's chat history is exported server-side (in-memory only, never stored anywhere else), classified by Gemini for serious distress/self-harm indicators, and **if serious**, a summary email with rationale and the 2–3 most relevant message excerpts is sent to the founder (jyotitiwari968538@gmail.com); if not serious, no action is taken and the account deletes automatically after 72 hours, and (b) a **silent 3-day well-being monitoring pass** logging only coarse signals (logins, resource taps, crisis flags, coarse sentiment flags — never message content). Both behaviors are deliberate, carefully scoped product decisions; legal review of their disclosure implications is strongly recommended before launch (see Section 17 and Section 19).
- Privacy & safety banner: prominent, always-visible note that MindEase is a wellness companion, not a substitute for professional care, with crisis guidance.
- File attachments in AI chat: users can attach PDFs, documents, and images (20 MB cap; PDF/PNG/JPG/JPEG/WEBP only) to chat messages; stored on Cloudinary, read by the AI, and visible in the conversation with previews and tap-to-open.
- "Download my data": users can export their profile, check-in summaries, and full conversation transcripts as a JSON file from Settings.

**Not included in MVP:**

- Third-party crisis notification (parents, counselors, teachers) — deferred to a later phase pending consent and legal review.
- Native Android app store release (Google Play Console) — MVP ships as a PWA installable on Android; native wrapper is a future enhancement.
- Weekly insight email/push digests, streaks, and gamification (explicitly skipped by the founder).
- Paid tiers, subscriptions, monetization, or advertising — the app is free forever; all infrastructure runs on free tiers (Gemini free tier, Supabase Spark, Vercel Hobby, Cloudinary free tier, Resend free tier) with documented config-only upgrade paths.
- Paid tiers, subscriptions, or any monetization — the app is free forever.
- Counselor/therapist accounts, dashboards, or B2B institutional features.
- Community features (forums, peer chat).
- Voice/video sessions, teletherapy booking.
- Clinical-grade screening with medical claims (no diagnosis ever; all outputs framed as supportive guidance).
- Analytics dashboards for the founder beyond basic event tracking.

## 4. User Personas

**Persona 1 — Aarav, 17, Class 12 student (primary):** Preparing for board exams and entrance tests; feels constant pressure from family and peers; will never tell parents or a school counselor about anxiety. Needs a private, free space to vent at night, quick stress-relief techniques between study sessions, and someone who notices when he's getting worse. Primary concerns: privacy, zero cost, no judgment, available at 11 PM when everything else is closed.

**Persona 2 — Priya, 20, first-year college student (primary):** Moved to a new city for college, feeling lonely and homesick; mood dips in waves; sometimes needs help, sometimes just company. Needs a gentle check-in that catches her low periods early, language comfort (prefers Hindi or English switching), and pointers to free support services if she ever needs a real person.

**Persona 3 — Rohan, 28, working young professional (secondary):** Experiences burnout; hears about "mental health apps" but distrusts apps that demand personal data or charge subscriptions. Needs minimal sign-up friction (Google login, minimal profile), proof that data can be deleted easily, and practical coping tools.

**Shared needs across all personas:** instant availability, privacy, free access, equal treatment, clear crisis resources, and an AI that responds in their chosen language with warmth rather than clinical coldness.

## 5. Core User Stories

**Onboarding & profile:**

- As a new user, I want to sign in with one tap using my Google account, so that I can start using MindEase immediately without filling long forms.
- As a new user, I want to choose my preferred language right at first login, so that the entire app and all AI conversations feel natural to me.
- As a new user, I want a warm welcome and an AI-guided mood assessment, so that the app understands how I'm feeling from day one.
- As a privacy-conscious user, I want to use MindEase with only a minimal profile, so that I feel safe sharing honest feelings.

**Check-ins:**

- As a user, I want to start a guided mood check-in anytime from the home screen, so that I can track how I'm really feeling.
- As a user, I want my check-in answers analyzed with a short, kind summary, so that I can understand my emotional state without interpreting numbers myself.
- As a user, I want to see my mood history over time, so that I can notice patterns (e.g., "my stress rises before exams").
- As a user, I want an optional gentle reminder to check in, so that I don't lose the habit (no forced notifications).

**AI companion chat:**

- As a user, I want to chat with the AI companion 24×7, so that I have someone to talk to even at odd hours.
- As a user, I want to attach a PDF, document, or image to my chat message, so that the AI can explain, summarize, or respond to what's in the file.
- As a user, I want the AI to respond in my chosen language, so that I can express myself fully.
- As a user, I want the AI to suggest simple coping techniques when I describe stress, sadness, or overwhelm, so that I get practical help right away.
- As a user, I want the AI to gently suggest professional resources when my messages suggest significant distress, so that I can get real human help when I need it.
- As a user, I want my chat history saved, so that I can revisit past conversations, and I want the ability to delete conversations I no longer want kept.
- As a privacy-conscious user, I want to download all of my data as a file, so that I have a copy of everything I've shared with MindEase.

**Resources & safety:**

- As a user in distress, I want one-tap access to free Indian helplines and support organizations, so that I can reach a human being quickly.
- As a user, I want to know clearly that MindEase is not a substitute for professional care, so that I make informed decisions about my health.

**Account & data control:**

- As a user, I want to request account deletion through a short form, so that I am sure my decision is deliberate.
- As a user, I want to see that my deletion will complete within 72 hours and be able to cancel it within that window, so that I retain full control over my data.
- As a user, I want my data actually removed after deletion, so that I can trust the platform long-term.

## 6. Feature Requirements

### F1. Google Sign-In & Minimal Profile

- **Description:** One-tap authentication via Google Sign-In (Firebase Auth or Supabase Auth with Google provider). Profile stores only: Google user ID, optional display name, optional avatar, preferred language, creation date. Nothing else is collected at signup.
- **User flow:** Open app → "Get Started" → Google sign-in popup → post-login: language selection screen → welcome + initial mood assessment. Returning users skip directly to the home dashboard.
- **Functional requirements:** Session persistence across refreshes; automatic auth state restoration; graceful handling of Google popup blockers (show clear retry instructions); sign-out option in settings.
- **Edge cases:** Google account deleted by user (stale token → soft logout with "Sign in again" prompt); sign-in popup blocked by browser → fallback button + message; network failure during sign-in → retry with toast; user signs in, then signs out and in with a different Google account → treat as new profile (warn about orphaned previous data availability window).
- **Priority:** Must-have

### F2. Language Selection & Full Localization

- **Description:** At first login only, user selects a language from a clear menu (English, Hindi at launch; architecture supports Tamil, Telugu, Kannada, Marathi later). The choice persists and controls: all UI strings (i18n dictionary), all AI system prompts (AI converses in that language), check-in question wording, and resources page labels.
- **User flow:** First login → language menu (large language-name cards with native script labels, e.g., "English", "हिन्दी") → tap → UI re-renders instantly → proceed to welcome.
- **Functional requirements:** Language stored in user profile (`preferred_language`); i18n namespace dictionary (English as fallback); AI system prompt includes language instruction on every request; ability to change language later in Settings (default: allowed, affects future chats; existing chats remain as-is).
- **Edge cases:** User selects a language, app reloads, selection appears lost → persist in both profile and localStorage; partial translation of a new language → fall back missing keys to English with a subtle indicator only in admin/dev mode (never in production UI).
- **Priority:** Must-have

### F3. Warm Welcome + AI-Guided Initial Mood Assessment

- **Description:** First-time onboarding after language selection: a warm, calm welcome screen explaining what MindEase is (1–2 sentences, in chosen language), followed by a short AI-guided mood assessment (~6–8 questions mixing validated-style Likert scales with one open text question). The AI produces a gentle, non-clinical mood snapshot ("It sounds like you've been under a lot of pressure lately…") and seeds the user's baseline.
- **User flow:** Language selected → Welcome screen (illustration + short copy + "Begin" button) → assessment flow (one question per screen, progress bar) → AI generates mood summary → user lands on home dashboard with their mood snapshot visible.
- **Functional requirements:** Assessment questions rendered from a versioned question bank (not hardcoded in UI); scoring stored in Supabase `checkins` with `type = 'initial'`; AI summary generated via Gemini using an empathetic, non-diagnostic system prompt; user can skip individual questions (but not the whole flow without confirming); assessment takes under 3 minutes on a mobile network.
- **Edge cases:** User answers all questions very negatively (possible acute distress) → still show supportive summary, and prominently surface crisis resources card at the end; network loss mid-assessment → save progress locally, resume on return; user abandons mid-flow → resume prompt on next visit, never force.
- **Priority:** Must-have

### F4. Periodic Emotional Check-Ins

- **Description:** Guided check-in questionnaire (10–12 short items: mood slider, stress level, sleep quality, energy, social connection, one open text field) that users can start anytime from the home screen. Check-ins are user-initiated; an optional in-app banner may gently remind users who haven't checked in recently (no forced push notifications in MVP).
- **User flow:** Home dashboard → "Check In Now" card → question flow with progress → results screen with mood summary, trend mini-chart vs. past check-ins, and tailored supportive message → optional "Talk to companion" or "View coping tools" CTAs.
- **Functional requirements:** `checkin_type = 'periodic'`; scores normalized to a 0–100 well-being index; trend computed over last 8 check-ins; results persisted; AI summary per check-in; check-in history list page.
- **Edge cases:** User takes two check-ins within an hour → allow, but show "You checked in recently" hint; extremely low score (<25) → surface crisis resources card prominently; long gap since last check-in → trend chart shows gap honestly (no interpolation pretending continuity).
- **Priority:** Must-have

### F5. 24×7 AI Companion Chat (Gemini 2.5 Flash)

- **Description:** A persistent chat interface available from anywhere in the app (floating action button + dedicated Chat tab). The companion is warm, validating, non-judgmental, never clinical or diagnostic, and always responds in the user's chosen language. It can: hold empathetic conversation, surface mood trend observations from check-in data when relevant, suggest coping techniques (breathing exercises with step-by-step guidance, journaling prompts, sleep hygiene tips, study-stress strategies, grounding exercises), and — when sentiment analysis of the conversation indicates significant distress — gently suggest the free resources page or helplines.
- **User flow:** Open chat → conversation list or new-chat button → type message (or voice-to-text via browser input) → streaming AI response → suggestions chips (coping tools, check-in, resources) appear contextually → user can end, and history is saved automatically.
- **Functional requirements:**
  - Backend server-side call to Gemini 2.5 Flash (never expose the API key client-side; use a Vercel serverless/API route with the `GEMINI_API_KEY` in Vercel environment variables).
  - Streaming responses for perceived responsiveness; fallback to non-streaming if streaming fails.
  - System prompt enforces: chosen language, empathetic tone, no diagnosis, no medication advice, no crisis-escalation notification claims, mandatory resource suggestion under defined distress conditions, safety preamble rules.
  - Content safety filters enabled (Gemini safety settings: block harassment, dangerous content, sexually explicit, and hate-speech categories per medium threshold, with self-harm handled via prompt + post-processing detection).
  - Context window management: send conversation summary + last N messages + relevant recent check-in scores (summary only, not raw transcripts unless needed) to keep token usage low (free-tier cost control).
  - Per-message save to Supabase `chat_messages` (async, non-blocking of UI).
- **Edge cases:** AI API rate limit / quota exhausted → graceful "taking a short break" message with retry + offline fallback (coping library suggestions); API error → show friendly error, never a raw stack trace; user sends abusive content → one firm but kind boundary response, continue conversation; user describes self-harm → immediate empathetic safety response + crisis resources card in-chat + resources page link (silent monitoring logs a `crisis_flag` on the session — see Section 17); streaming stalls → auto-retry once, then show complete-response fallback; extremely long single message (>4,000 chars) → truncate with notice.
- **Priority:** Must-have

### F6. Mood Trend Insights

- **Description:** Dashboard panel and per-check-in results showing the user's well-being index over time (line chart of last 8 check-ins) plus a one-sentence AI-generated observation ("Your well-being dipped this week — want to talk about it?"). Insights are supportive, never alarming, never diagnostic.
- **User flow:** Dashboard → Trends card → expand → chart + observation + CTA to chat or check in.
- **Functional requirements:** Computed from `checkins` scores only (deterministic baseline) enriched by an optional AI one-liner; works with as few as 2 check-ins; hides chart when insufficient data (empty state).
- **Edge cases:** Only one check-in exists → show friendly "Check in a few more times to see your trend" empty state instead of a broken chart; mood swings wildly → AI observation softens language ("some ups and downs") rather than dramatizing.
- **Priority:** Must-have

### F7. Resources Directory (Free Indian Mental Health Support)

- **Description:** Curated, static-backed page of free Indian mental-health resources: national helplines (Kiran 1800-599-0019, Tele-MANAS 14416, Vandrevala Foundation 9999 666 555, iCall +91 9152987821, AASRA +91 9820466726), online counseling/chat services (e.g., The Mind Clan, Vandrevala chat), and crisis guidance. Each entry: name, description in user's language, phone number (tap-to-call on mobile), hours, and external link (opens in new tab).
- **User flow:** Home → Resources tab/card → list with categories (Helplines, Chat Support, Organizations) → tap number → dial; tap org → opens website.
- **Functional requirements:** Data from a versioned JSON/Supabase table (admin-editable later); tap-to-call via `tel:` links; disclaimer that numbers/hours change and users should verify; prominent emergency guidance ("If you are in immediate danger, call 112") at page top.
- **Edge cases:** Number invalid/outdated → report/feedback button on each entry; user on desktop with no phone → show copy-to-clipboard for number; resources page reached during an in-chat crisis flag → auto-scroll with highlighted card.
- **Priority:** Must-have

### F8. Chat History, Attachments & Data Control

- **Description:** All chats and check-ins stored in Supabase (founder requirement). The AI chat supports file attachments — users may attach **PDFs, documents, and images** (max 20 MB; formats PDF/PNG/JPG/JPEG/WEBP) which are uploaded to Cloudinary via server-issued signed signatures and read by Gemini as part of the conversation (e.g., "explain this document", "what's in this image"). Attachments render as previews in the message list and open in a viewer; each conversation shows its attachment count. Users can view their chat list, open any past conversation, and delete individual conversations or all data via Settings. Check-in raw answers are retained for only **30 days**, after which they are compressed into a short summary stored in the check-in record and the detail is permanently deleted; chat messages older than 90 days are auto-purged. Deletion of items is immediate; account deletion follows the delayed flow (F9).
- **User flow:** Chat: tap the attachment (paperclip) icon → choose file → upload with progress → message sends with file preview. Settings → "Download my data" → JSON file downloads. Settings → "My Data" → list of chats/check-ins → delete per item or "Delete all my data" (confirm modal) → confirmation toast.
- **Functional requirements:** Row-level security so users read/delete only their own rows; soft-delete markers for audit + hard purge on a weekly cron (or on next deployment job); chat messages retained up to 90 days max, with older data auto-purged (configurable default).
- **Edge cases:** User deletes a conversation while on the chat screen → redirect to conversation list with toast; delete-all during an active chat → end session cleanly; failed delete (network) → retry banner, never silent failure.
- **Priority:** Must-have

### F9. Delayed Account Deletion (72-Hour Window)

- **Description:** Account deletion requires intent confirmation, not one-click: user opens Settings → "Delete Account", fills a short reason form (free text + select), and submits. They receive confirmation: "Your account and data will be permanently deleted within 72 hours. You can cancel anytime before then." During the 72-hour window a `deletion_scheduled_at` state keeps the account technically active; a Cancel Deletion button remains visible on the banner. Per founder decision, a silent 3-day well-being monitoring pass runs during this window (details Section 17) — the user is NOT told about this monitoring. This decision carries legal/ethical risk and is flagged for review.
- **User flow:** Settings → Delete Account → reason form (required) → confirmation screen with 72-hour banner → (optional cancellation via banner button → confirmation) → after 72h, scheduled purge job removes all user data and disables the auth link.
- **Functional requirements:** `deletion_requested` flag + `deletion_scheduled_at` + `deletion_cancelled_at` on `profiles`; Supabase scheduled function (pg_cron) or Vercel cron endpoint polling for due deletions; purge deletes: `checkins`, `chat_messages`, `profile`, and requests Firebase/Supabase Auth user deletion; idempotent purge (double-run safe); post-purge, re-login with the same Google account creates a fresh clean profile.
- **Edge cases:** User cancels at hour 71 → flag cleared, banner removed, monitoring pass ends; user requests deletion twice → second request is a no-op with informational toast; purge job fails → retry with exponential backoff + admin alert (founder email log); user's Google account itself deleted → orphaned Supabase rows caught by a separate 90-day orphan purge job.
- **Priority:** Must-have

### F10. Coping Tools Library

- **Description:** A static, always-available library of evidence-informed self-help techniques, organized into categories: breathing exercises (4-7-8, box breathing with animated visual guide), grounding (5-4-3-2-1), journaling prompts, sleep hygiene, study-stress management, and mood-boosting micro-actions. Content localized to the user's language. The AI chat can also reference these tools by ID when suggesting them.
- **User flow:** Home → "Coping Tools" card → category grid → tool detail with step-by-step guidance and optional timers/animation → back to chat or check-in.
- **Functional requirements:** Versioned content JSON; no medical claims in copy; each tool has a `tool_id` for AI referencing; simple in-browser timer/animation (no external media assets to keep bundle light).
- **Edge cases:** User in acute distress on the page → crisis banner at top; timer interrupted by tab switch → pause/resume gracefully.
- **Priority:** Should-have (included in MVP since AI chat referencing requires it; keep scope minimal)

### F11. Safety Banner & Non-Clinical Positioning

- **Description:** A persistent, unobtrusive safety note across the app: "MindEase is a supportive wellness companion, not a substitute for professional medical care. If you're in crisis, please reach a helpline." Accessible from every screen; crisis resources one tap away.
- **Functional requirements:** Fixed component; dismissible per session only (never permanently); localized.
- **Priority:** Must-have

## 7. Pages & Screens

| # | Screen | Purpose | Key Components |
|---|---|---|---|
| S1 | Landing / Auth Gate | Entry for new and returning users | Hero with calm illustration, "Get Started" (Google Sign-In), safety disclaimer, language toggle, feature highlights |
| S2 | Language Selection | Choose interface + conversation language (first login) | Native-script language cards, minimal copy |
| S3 | Welcome + Initial Mood Assessment | Warm intro + baseline mood capture | Welcome panel, question stepper (progress bar), text inputs, mood slider |
| S4 | Mood Snapshot Result | Show AI-generated baseline summary | Summary card, well-being index, CTAs (start chatting, view tools) |
| S5 | Home Dashboard | Central hub | Greeting, "Check In Now" card, AI companion FAB, mood trend mini-chart, coping tools card, resources card, safety banner |
| S6 | Check-In Flow | Guided periodic check-in | Question stepper, sliders, text area, progress indicator |
| S7 | Check-In Results | Scores + AI summary + trend | Well-being index, trend chart, AI observation, coping/resources CTAs |
| S8 | Check-In History | List of past check-ins | Card list with date + index, tap to detail |
| S9 | AI Chat (Companion) | 24×7 conversation | Message list, input with send, streaming response, suggestion chips, conversation header |
| S10 | Chat List | Past conversations | List of conversations with last message preview, new chat button, delete actions |
| S11 | Resources Directory | Free Indian helplines & orgs | Category sections, tap-to-call rows, external links, emergency banner, feedback/report button |
| S12 | Coping Tools Library | Self-help techniques | Category grid, tool detail with steps + timers |
| S13 | Settings | Profile, language, data, deletion | Display name/avatar edit, language change, My Data section, Delete Account flow |
| S14 | Delete Account (Request + Banner State) | Delayed deletion form & cancellation | Reason form (required), confirmation, 72-hour cancellation banner |
| S15 | Profile (minimal) | Optional identity details | Display name, avatar (optional), account creation date |

**Cross-screen component states (apply to all):**

- **Empty states:** No check-ins → friendly illustration + "Take your first check-in to start seeing your mood trend" + CTA. No chats → warm prompt ("Hi, I'm here whenever you want to talk") + suggested starters. Trend chart insufficient data → chart placeholder + message.
- **Error states:** Network failure → inline retry button + calm message ("We couldn't reach the server — please try again"). AI unavailable → "MindEase is taking a short break; here are some self-help tools meanwhile" + coping tools link. Form errors → field-level inline messages, never alert boxes.
- **Loading states:** Skeleton screens for dashboard cards; shimmer on message list; inline spinner with "Thinking…" label during AI streaming start; never block full-screen loading except first app paint.

## 8. Navigation Structure

**Structure:** A bottom navigation bar on mobile / left sidebar on desktop with four top-level destinations, plus a floating action button (FAB) for the AI chat on every screen.

| Route | Nav Item | Access |
|---|---|---|
| `/` → `/home` | Home | Authenticated default |
| `/check-ins` | Check-Ins | Nav item 2 |
| `/chat` | Chat | Nav item 3 (also FAB) |
| `/resources` | Resources | Nav item 4 |
| `/tools` | Coping Tools | Accessible via Home card + nav (5th slot on desktop sidebar; drawer on mobile) |
| `/settings` | Settings | Avatar/profile icon top-right |

**Routing rules:**

- Unauthenticated users: any deep link redirects to S1 (Landing/Auth Gate) with a `redirect` param so returning users land where they intended.
- First-time authenticated users: redirect `/home` → `/onboarding/language` → `/onboarding/assessment` → `/home`.
- Users with an active deletion request see a persistent top banner with Cancel Deletion; navigating to Settings also shows the banner.
- Deep links to `/chat/:id` open the specific conversation.
- PWA: manifest, service worker, and App Shell caching so the app opens instantly and works partially offline (static content + cached past chats read-only when offline; chat send disabled offline with a clear label).

## 9. Data Models

All data lives in **Supabase (PostgreSQL)**. Tables use UUID primary keys, `created_at`/`updated_at` timestamps, and strict Row-Level Security (see Section 10). Example records are illustrative.

### `profiles`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK, = Supabase auth user id) | One row per user |
| `email` | TEXT | From Google login, optional display (store; show masked) |
| `display_name` | TEXT NULL | Optional, max 40 chars |
| `avatar_url` | TEXT NULL | Optional |
| `preferred_language` | TEXT NOT NULL DEFAULT 'en' | 'en', 'hi', … |
| `onboarding_completed` | BOOLEAN DEFAULT false | Gates assessment flow |
| `baseline_wellbeing_index` | SMALLINT NULL | 0–100 from initial assessment |
| `deletion_requested` | BOOLEAN DEFAULT false | |
| `deletion_scheduled_at` | TIMESTAMPTZ NULL | Set on form submission (+72h) |
| `deletion_cancelled_at` | TIMESTAMPTZ NULL | Set on cancellation |
| `deletion_severity` | TEXT NULL | 'none' \| 'serious' \| 'uncertain' — result of the AI severity classification |
| `deletion_alert_sent` | BOOLEAN DEFAULT false | Idempotency flag ensuring at most one founder email per deletion |
| `created_at` / `updated_at` | TIMESTAMPTZ | |

Example: `(550e8400-…, 'a…@gmail.com', NULL, NULL, 'hi', true, 58, false, NULL, NULL, …)`

### `checkins`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `user_id` | UUID FK → profiles.id | |
| `type` | TEXT | 'initial' \| 'periodic' |
| `wellbeing_index` | SMALLINT | 0–100 normalized score |
| `answers` | JSONB | Question-id → answer map, e.g. `{"q_mood": 3, "q_sleep": 2, "q_open": "exams压力大…"}` |
| `ai_summary` | TEXT NULL | Localized AI-generated summary |
| `crisis_flag` | BOOLEAN DEFAULT false | Post-processing detection |
| `summary` | TEXT NULL | Compressed retained gist after raw answers purge |
| `language` | TEXT | Snapshot of language at time of check-in |
| `created_at` | TIMESTAMPTZ | |

**Retention rule:** a daily scheduled job compresses `answers` older than 30 days into `summary` and permanently deletes the raw JSONB; full answers are gone after 30 days by design.

Example: `(…, user A, 'periodic', 41, {"q_mood": 2, "q_sleep": 1, …}, 'It sounds like exam pressure has been heavy…', false, 'hi', …)`

### `conversations`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `user_id` | UUID FK → profiles.id | |
| `title` | TEXT NULL | AI-generated 1-line title from first message |
| `language` | TEXT | |
| `created_at` / `last_message_at` | TIMESTAMPTZ | |

### `chat_messages`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `conversation_id` | UUID FK → conversations.id | |
| `role` | TEXT | 'user' \| 'assistant' |
| `content` | TEXT | Max 8,000 chars per message |
| `attachment_url` | TEXT NULL | Cloudinary secure URL if the message carries a file |
| `attachment_type` | TEXT NULL | 'image' \| 'pdf' \| 'document' |
| `created_at` | TIMESTAMPTZ | |

**Retention rule:** daily job deletes messages older than 90 days. Uploaded files live in Cloudinary (per-user folder `mindease/{user_id}/`) and are bulk-deleted by the purge job when the account is purged.

Index: `(conversation_id, created_at)` for ordered fetch. Auto-purge rows older than 90 days (daily job).

### `deletion_log`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `user_id` | UUID | |
| `reason` | TEXT NULL | From deletion form |
| `requested_at` | TIMESTAMPTZ | |
| `cancelled_at` | TIMESTAMPTZ NULL | |
| `purged_at` | TIMESTAMPTZ NULL | |

### `monitoring_events` *(silent 3-day well-being pass during deletion window)*

| Column | Type | Notes |
|---|---|---|
| `id` | UUID (PK) | |
| `user_id` | UUID | Account in deletion window |
| `signal_type` | TEXT | 'login' \| 'negative_sentiment' \| 'crisis_flag' \| 'resource_tap' |
| `detail` | JSONB NULL | Minimal context |
| `created_at` | TIMESTAMPTZ | |

This table is written only by background jobs, never readable by the user. It exists purely to support the founder's 3-day monitoring requirement; its design and disclosure implications are addressed in Sections 17 and 19. In a future phase, significant signals during this window should trigger a human-reviewed flow, not automated action.

### Additional deletion-window behavior (founder requirement, TRD Section 5 endpoint A7)

When the daily cron processes accounts in the deletion window, it additionally runs the **severity pipeline**: each account's chat messages and check-in summaries are loaded into server memory (never written anywhere), Gemini classifies them with a strict JSON schema for severe-distress/self-harm indicators, and only if the result is `serious` does the system send one email to the founder containing the classification rationale and the 2–3 most relevant message excerpts (≤ 500 chars each). Non-serious cases receive no action, and the export is discarded immediately. The email recipient is the founder's registered address (jyotitiwari968538@gmail.com).

### `resources`

Static/seeded table: `id`, `category` ('helpline' \| 'chat_support' \| 'organization'), `name_key` (i18n key), `description_key`, `phone` NULLABLE, `hours_key`, `url` NULLABLE, `display_order`, `active` BOOLEAN.

### Relationships

`profiles` 1:N `checkins`, 1:N `conversations`; `conversations` 1:N `chat_messages`; `profiles` 1:N `deletion_log`, 1:N `monitoring_events`. All child rows cascade-delete on purge (hard delete executed by the purge job, not DB CASCADE, so the job remains auditable).

## 10. Authentication & Authorization

**Login/signup requirements:** Google Sign-In only (Supabase Auth Google OAuth provider or Firebase Auth; recommended: Supabase Auth for single-vendor simplicity). No email/password, no phone verification, no other identity proof. Account creation is passive — the first successful Google login creates the `profiles` row; no additional registration form.

**User roles:** Two roles only:

| Role | Definition | Permissions |
|---|---|---|
| `user` | Any authenticated person | Full access to own check-ins, chats, settings, resources; cannot see any other user's data; cannot access admin functions |
| `admin` | Founder only (hardcoded by email or `app_metadata` flag, max a handful of emails) | Read-only access to aggregated anonymized usage stats; manage resources table; view deletion_log; view monitoring_events; never reads chat message content or check-in answers in plaintext for any user |

**Permissions model (Supabase RLS):**

- Every table has `ENABLE ROW LEVEL SECURITY`. Policies: users may `SELECT/INSERT/UPDATE/DELETE` rows only where `user_id = auth.uid()`. Admin role gets limited service-role policies restricted to the columns listed above.
- The AI backend route uses a **service-role key server-side only** (never shipped to the client). Client calls the backend route, which authenticates the caller via session cookie/token, then performs DB operations with the service role under the same logical rules (user-scoped queries enforced in code).

**Protected routes:** All routes except `/` (landing), `/resources` (public), and `/tools` (public, no auth needed to read) require authentication. Unauthenticated access redirects to landing. The AI chat API route (`/api/chat`) rejects requests without a valid session, returning `401`.

## 11. API Requirements

Frontend is Next.js (App Router); all AI and sensitive logic runs in server-side Route Handlers. Public Gemini calls are forbidden. Rate limits (per the TRD): `/api/chat` 30 req/min/user and 500 messages/day/user; `/api/checkins` 10/hr/user; `/api/account/deletion` 3/day/user; `/api/upload-signature` 20 req/min/user; `/api/analytics/event` 60/min/IP — implemented as a server-side in-memory LRU limiter (no Redis) with per-user database message counters as a secondary guard on chat. Full endpoint specifications, payloads, and validation rules are in the companion TRD Section 5.

| # | Endpoint / Action | Method | Purpose | Request | Response | Validation |
|---|---|---|---|---|---|---|
| A1 | `/api/chat` | POST | Stream AI companion response | `{ conversation_id, messages: [{role, content}], checkin_summary, language, attachment?: {url, type} }` | SSE/NDJSON stream of assistant tokens; on error, JSON error | Auth session required; `content` ≤ 8,000 chars; `language` ∈ supported list; rate limit 30 req/min/user and 500 messages/day/user |
| A2 | `/api/conversations` | GET | List user's conversations | query: `limit`, `offset` | `{ conversations: [{id, title, last_message_preview, last_message_at}], total }` | Auth required; own rows only |
| A3 | `/api/conversations` | POST | Create conversation | `{ language }` | `{ id }` | Auth required |
| A4 | `/api/conversations/:id` | DELETE | Delete one conversation + messages | path id | `{ deleted: true }` | Auth required; ownership check; 404 if missing |
| A5 | `/api/checkins` | POST | Submit check-in (initial or periodic) | `{ type, answers: {q: v} }` | `{ id, wellbeing_index, ai_summary, trend }` | Auth; answer schema validated server-side against question bank; `wellbeing_index` computed server-side (never trust client) |
| A6 | `/api/checkins` | GET | Check-in history | query: `limit`, `offset` | `{ checkins: [{id, type, wellbeing_index, ai_summary, created_at}] }` | Auth; own rows only; answers JSONB excluded from list view |
| A7 | `/api/profile` | GET/PATCH | Read/update minimal profile (name, avatar, language) | PATCH: subset of `{display_name, avatar_url, preferred_language}` | profile object | Auth; field allowlist; name ≤ 40 chars; language ∈ list |
| A8 | `/api/account/deletion` | POST | Request account deletion | `{ reason }` | `{ deletion_scheduled_at, window_hours: 72 }` | Auth; reason required (min 10 chars); idempotent; sets flag + schedule (+72h); writes `deletion_log`; schedules monitoring pass |
| A9 | `/api/account/deletion/cancel` | POST | Cancel pending deletion | `{}` | `{ cancelled_at }` | Auth; 404 if no pending request; clears flags |
| A10 | `/api/data/purge` (cron) | GET (secret-token protected) | Hard-purge due deletions | none | `{ purged: [user_ids] }` | Vercel cron or external trigger with signed secret; idempotent; deletes all user tables + auth identity; writes `purged_at` |
| A11 | `/api/monitoring/pass` (cron) | GET (secret-token protected) | Run silent 3-day well-being pass over accounts in deletion window | none | `{ evaluated: n, flagged: n }` | Secret-protected; runs daily; records `monitoring_events`; see Sections 17/19 for scope |
| A11b | `/api/upload-signature` | POST | Issue Cloudinary signed-upload signature for chat attachments | `{}` | `{ signature, api_key, cloud_name, timestamp, folder, max_file_size: 20MB }` | Auth required; folder namespaced per user; signature expires in 10 min |
| A11c | `/api/account/export` | GET | "Download my data" — JSON export of profile, check-in summaries, and conversation transcripts | none (query params optional) | JSON file download | Auth required; own data only |
| A12 | `/api/resources` | GET | Public resources directory | query: `language` | `{ categories: [{name, resources: [...]}] }` | Public; localized strings; SWR-cached 1 hour |
| A13 | `/api/analytics/event` | POST | Client-side event tracking (anonymous) | `{ event, props? }` | `{ ok: true }` | Allowlisted event names only; PII-stripped server-side |

## 12. Third-Party Integrations

| Service | Purpose | Plan / Cost | Notes |
|---|---|---|---|
| Google Identity (via Supabase Auth) | Sign-in | Free | Single OAuth provider for MVP |
| Supabase | Auth, Postgres DB, RLS, versioned CLI migrations | Free tier (Spark) | 500 MB DB, 50k MAU; sufficient for MVP |
| Google Gemini 2.5 Flash API | AI companion chat (including file understanding), check-in summaries, mood observations, deletion severity classification | Free tier (rate-limited RPM/TPM) | Server-side only; context-budgeted prompts to stay in free tier; monitor usage dashboard weekly; usage alert at 80% quota |
| Cloudinary | Chat file attachments (PDF/PNG/JPG/JPEG/WEBP, 20 MB cap), CDN delivery, per-user folders, bulk delete on purge | Free tier | 25 GB storage + 25 GB monthly bandwidth free — sufficient for MVP; monthly bandwidth alert at 80% |
| Resend | Severity-alert email to founder (the only operational email in the system) | Free tier | 100 emails/day free — far above need |
| Vercel | Hosting, serverless API routes | Free tier (Hobby) | 100 GB-hr; scheduled cron jobs via GitHub Actions workflows calling secret-gated endpoints (see Section 21) |
| Google Fonts | Typography (e.g., Inter + Noto Sans Devanagari for Hindi) | Free | |
| Tel: links / clipboard API | Helpline tap-to-call and copy | Native browser | No cost |
| Sentry (free tier, optional) | Error monitoring | Free tier | Recommended but optional |

Explicitly **not** integrated in MVP: payment processors, SMS gateways, push-notification services (FCM), email services beyond Resend's single severity flow, map services, and analytics ad networks.

## 13. UI/UX Requirements

**Design style:** Calm, warm, and human. Soft rounded corners (12–16 px radius), generous whitespace, low-saturation palette. Primary color: a soothing teal/sage green (#3E8E7E family); accents: soft lavender for insights, warm coral reserved exclusively for crisis/urgent elements so urgency is always visually unambiguous. No red anywhere except safety contexts. Subtle gradients only on the landing hero; flat elsewhere for performance.

**Layout:** Mobile-first single-column; bottom nav (4 items + FAB) on ≤768 px; left sidebar on desktop with 1200 px max content width. Chat interface mimics familiar messenger patterns (bubbles, avatars, timestamps) to reduce learning cost. Dashboard is a card grid that collapses to a vertical stack on mobile.

**Responsiveness:** Fully fluid from 320 px to ultrawide; chat input pinned to viewport bottom; check-in stepper centers on mobile and left-aligns on desktop.

**Accessibility:** WCAG 2.1 AA targets: all text ≥ 4.5:1 contrast (safety banner ≥ 7:1); full keyboard navigation with visible focus rings; ARIA labels on icon buttons; live regions for streaming AI responses; `prefers-reduced-motion` honored (disable chart/animation easing); Hindi text uses Noto Sans Devanagari at equal visual weight to Latin text; screen-reader order matches visual order; tap targets ≥ 44 px.

**Components (shared design system):** `Button` (primary/secondary/ghost + loading), `Card`, `QuestionStepper`, `MoodSlider`, `TrendChart` (lightweight SVG/canvas, no chart library bloat), `ChatBubble`, `StreamingText` (typewriter reveal), `SafetyBanner`, `CrisisCard`, `DeletionBanner`, `Skeleton`, `EmptyState`, `Toast`. Localized via a typed i18n helper so missing keys fail loudly in dev.

**Branding assumptions:** Logo = a simple rounded "mind" mark (leaf/brain fusion) in primary teal; tone of voice = warm, respectful, never patronizing, never clinical; English name "MindEase" stays in Latin script across languages (with a localized tagline). Illustrations: soft, abstract, inclusive figures (use one lightweight SVG illustration set, no stock photos).

## 14. Notifications

**Email (one purpose only):** the AI severity-analysis email to the founder during account deletions (Section 10 behavior), sent via Resend only when a deletion is classified serious. No other emails exist in the system.

**In-app only otherwise (MVP):** A gentle, dismissible in-app reminder banner on the dashboard for users whose last check-in was ≥ 3 days ago ("We'd love to know how you're doing — take a quick check-in"). No push notifications, no email, no SMS in MVP (founder explicitly skipped notification prompts; also keeps the free-tier architecture simple and avoids notification-permission friction that hurts early trust). A `notification_opt_out` toggle in Settings lets users silence the banner permanently. Future phase: optional push via Firebase Cloud Messaging once the PWA proves engagement.

## 15. Payments & Billing

**None.** MindEase is 100% free for users with no tiers, no credits, no subscriptions, and no ads. There is no checkout, billing portal, or payment state to implement. All infrastructure runs on free tiers (Gemini, Supabase Spark, Vercel Hobby, Cloudinary, Resend); operational cost is managed as an engineering guardrail — rate limiting (Section 11), retention policies (30-day check-in answers, 90-day chats), and usage alerts at 80% of each vendor's free allowance, with config-only upgrade paths documented in the TRD (Section 8).

## 16. Admin Panel

No full admin UI in MVP. Admin capabilities are limited and deliberate (privacy-first posture):

| Capability | Mechanism | Access |
|---|---|---|
| Manage resources directory (add/edit/deactivate entries) | Direct Supabase Table Editor or a protected `/admin/resources` page behind admin role gate | Founder only |
| View anonymized usage stats (signups, check-ins/week, chats/week, resource taps, deletion requests) | Read-only view on `/admin/stats` fed by aggregate SQL views (no user-level data, no message content, no answers) | Founder only |
| Deletion audit | Read `deletion_log` and `monitoring_events` summaries | Founder only |
| Emergency content notice | A single string in DB shown as a sitewide banner (`/api/notice`) | Founder only |

Principle: the founder can never browse any individual's chats or check-in answers through any interface. Any individual-level review (only justifiable in a crisis scenario in a future phase) must be a deliberate, logged, separate workflow — out of scope for MVP.

## 17. Security Requirements

**Data validation:** All client inputs re-validated server-side in every API route (allowlists for enums, length limits, JSON schema for `answers`, sanitized text). XSS prevention via framework defaults (Next.js escapes by default) + no `dangerouslySetInnerHTML` except for carefully sanitized localized strings. No client-side trust of computed values (well-being index, crisis flags).

**Rate limiting (per TRD):** server-side in-memory LRU limiter (no Redis — zero cost; slight imprecision across Vercel's distributed instances is absorbed by over-provisioned caps), plus per-user database message counters as a secondary guard on `/api/chat`: `/api/chat` 30 req/min/user and 500 messages/day/user; `/api/checkins` 10/hr/user; `/api/account/deletion` 3/day/user; `/api/upload-signature` 20 req/min/user; `/api/analytics/event` 60/min/IP; global abuse cap per IP. All 429 responses include a calm, localized message.

**Access control:** Supabase RLS on all tables (Section 10); service-role key never leaves server; admin routes gated by role check plus signed secret for cron endpoints; session cookies httpOnly + Secure + SameSite=Strict.

**Privacy considerations:**

- Minimal collection by default: nothing beyond Google identity, optional name/avatar, language, and usage-derived data.
- Check-in open-text answers and chat messages are sensitive mental-health data: encrypted at rest (Supabase default), never used for any purpose other than serving the user (no advertising, no third-party sharing, no model training on user data — Gemini API terms govern this; review Google's data-retention settings and disable data-logging for API calls if the Gemini console offers opt-out).
- The **silent 3-day monitoring pass** (Section 9 `monitoring_events`) is a deliberate founder decision: during the deletion window, the system silently logs coarse well-being signals (logins, resource taps, coarse sentiment flags — never storing full message content) to assess whether the user is okay. The user sees only the deletion timeline and is not informed of this monitoring.
- The **AI severity-analysis email at deletion** (Section 9 additional behavior) is likewise deliberate: an in-memory-only classification pass over the deleting account's chats, with an email to the founder containing only a summary and up to three short excerpts, sent only when severity is classified serious. Non-serious deletions proceed silently.
- **Both behaviors are flagged as significant legal/ethical risks** under India's DPDP Act 2023 (consent and transparency duties) and general mental-health data ethics. Recommended mitigation before public launch: obtain independent legal review; at minimum, cover both behaviors in the Privacy Policy's data-processing description (without highlighting them in UX); keep monitored data coarse and short-retained (deleted with the account purge), and never acted upon automatically. Document these as known PRD decisions for the founder.
- Privacy Policy and Terms pages (static, versioned) required before launch.

**Sensitive data handling:** Crisis-flagged sessions (`crisis_flag = true`) are never exposed in any analytics view. Deletion purge is hard delete (rows removed, not just flagged) and re-runnable, and includes Cloudinary bulk-deletion of the user's uploaded files. Uploads to Cloudinary are gated behind server-issued signed signatures (10-minute expiry, per-user folder, 20 MB cap, PDF/PNG/JPG/JPEG/WEBP only) so the API secret never reaches the browser. Logging: API logs must never record request bodies of chat, check-in, or severity endpoints (configure structured logging to redact those paths). File uploads are additionally validated server-side against the signed signature before being referenced in a message.

## 18. Analytics & Tracking

Anonymous, event-based, privacy-preserving (no per-user behavioral profiling, no third-party trackers in MVP). Events captured via API A13, allowlisted names only:

| Event | Trigger | Props (all anonymized) |
|---|---|---|
| `signup_completed` | First Google login creates profile | language |
| `onboarding_completed` | Assessment finished | baseline_index_bucket (low/med/high only) |
| `checkin_started` / `checkin_completed` / `checkin_abandoned` | Check-in flow states | type, duration_bucket |
| `chat_started` / `message_sent` / `chat_error` | Chat activity | language (never content) |
| `crisis_resource_shown` / `crisis_resource_tapped` | Crisis card views/clicks | resource_id |
| `tool_viewed` | Coping tool open | tool_id |
| `deletion_requested` / `deletion_cancelled` / `deletion_purged` / `deletion_severity_classified` / `deletion_alert_sent` | Deletion lifecycle | none |
| `file_attached` | Attachment uploaded in chat | resource_type, attachment_type (never content) |
| `language_changed` | Settings change | from, to |

Founder consumes aggregates only via `/admin/stats`. No product-analytics SaaS (Mixpanel/Amplitude) in MVP to avoid third-party data sharing of sensitive-context events.

## 19. Edge Cases

The following extend and consolidate feature-level edge cases into platform-level behaviors:

1. **Acute distress signal (chat or check-in):** The app never panics, never claims to assess risk clinically, and never notifies third parties (MVP). It responds with an empathetic safety message, shows the in-chat crisis card with the national emergency number (112) and Kiran/Tele-MANAS, and links to the Resources page. If the account is in its deletion window, the signal is logged to `monitoring_events` (silent per founder decision).
2. **Concurrent sessions:** User signed in on two devices; both may chat simultaneously; last-write-wins is acceptable for profile fields; chat streams are per-device.
3. **Gemini free-tier exhaustion:** The app degrades to a "companion is resting" state with static coping tools and a retry button; never crashes or shows raw API errors; usage alert to founder email when quota hits 80%.
4. **Supabase free-tier limits (500 MB DB):** Chat purge at 90 days, 30-day answer compression, plus a monthly DB-size report.
5. **Vercel hobby limits (serverless function execution 10s):** Gemini streaming starts within 3 s; heavy document chats show a "Reading your file…" state and stream within budget; oversized files (20 MB) are rejected upfront; fallback retry UI if a timeout ever occurs (a $20/mo Pro upgrade is the clean escape hatch if chat volume grows).
6. **Offline state:** PWA shell loads offline; past chats readable (cached); sending chat/check-in disabled with clear "You're offline" label; queued actions are NOT silently buffered for privacy (a queued message that fails is discarded with explanation — silently storing unsent mental-health content on-device conflicts with the minimal-data posture).
7. **Language mismatch in old chats:** Conversations retain the language they were created in; UI labels localize, message content does not re-translate retroactively.
8. **Google account reuse after purge:** Re-login creates a clean profile; orphaned rows from a previous failed purge are caught by the 90-day orphan job.
9. **Timezone/clock skew:** All timestamps server-authoritative (DB `now()`); deletion windows computed server-side.
10. **Accessibility of AI outputs:** Streaming text must not interrupt screen readers mid-sentence; aria-live set to polite, and full response announced on completion.
11. **Minors using the app:** The app is open to all users including under-18s. MVP contains no age gating (founder: "everyone"), but the Privacy Policy must address parental rights under DPDP Act for minors, and future phases should consider an age-appropriate design review.

## 20. Technical Architecture

**Recommended frontend stack:** Next.js 14+ (App Router, TypeScript, Tailwind CSS). React Server Components for static pages; client components for chat, steppers, and charts. i18n via a lightweight typed dictionary (e.g., `next-intl` or a custom 200-line helper — custom preferred to minimize dependency weight). PWA via `next-pwa` or handwritten service worker + `manifest.json`.

**Recommended backend stack:** Next.js API Routes (serverless functions) for all AI, auth-proxying, and data operations — one codebase, zero separate backend server, zero hosting cost beyond Vercel hobby.

**Database:** Supabase Postgres with RLS (Section 9 schema). Supabase Auth with Google OAuth provider. Schema managed as versioned migrations via the Supabase CLI committed to Git (the founder applies and commits schema changes from the CLI, with the AI agent generating the SQL); cleanup jobs (30-day answer compression, 90-day chat purge, orphan cleanup) run as daily GitHub Actions workflows calling secret-gated API endpoints.

**Authentication:** Supabase Auth (Google provider) + `auth-js` client SDK; session via httpOnly cookie (`createServerClient`).

**Hosting:** Vercel Hobby. Scheduled jobs (deletion purge, severity analysis, silent monitoring pass, retention compression) run as daily GitHub Actions workflows (03:00 IST) calling the secret-gated cron endpoints — fully free and independent of Vercel hobby cron limits.

**File storage:** None required in MVP (avatars can be Gravatar-derived or initials-based avatars to avoid Supabase Storage entirely and stay within zero-cost posture; if custom avatars are desired, use Supabase Storage free 1 GB).

**Background jobs:** Four jobs only, all daily GitHub Actions workflows calling secret-gated endpoints, all idempotent and logged: (1) chat auto-purge (>90 days) + orphan cleanup; (2) deletion purge (accounts past 72 h, including Cloudinary folder deletion); (3) silent monitoring pass (accounts in deletion window); (4) retention compression (check-in answers >30 days → summary + raw delete) + the deletion-window severity classification pass. A fifth alert job emails the founder when Gemini quota or Cloudinary bandwidth hits 80% of its free allowance.

**AI layer:** Gemini 2.5 Flash via Google's REST API (`generateContent` with streaming), including multimodal requests: chat messages may carry a Cloudinary URL (PDF or image), which Gemini reads inline. Per-request payload budget: system prompt (~800 tokens) + last 10 messages + compressed check-in summary (~200 tokens) + file context. Prompt templates versioned in `lib/prompts/` with language variants, plus a dedicated severity-classification prompt for the deletion pipeline. Safety settings: HARASSMENT/DANGEROUS/SEXUAL/HATE blocked at MEDIUM; self-harm handled at prompt + post-processing level (keyword/sentiment pass on incoming user messages) since Gemini's self-harm filter may terminate the call — post-processing must still produce the safety response.

## 21. Implementation Instructions for AI Coding Tool

**Direct instructions for Claude Code / Cursor / Codex / Replit:**

**Build order (do not deviate — each step must be runnable before the next):**

1. Scaffold: `npx create-next-app@latest mindease --typescript --tailwind --app --src-dir --git`. Install: `@supabase/supabase-js`, `supabase/auth-js`, `next-intl` (or skip per architecture choice), `lucide-react`, `framer-motion` (optional, for gentle animations).
2. Supabase project: enable Google OAuth (provide founder's Google Cloud OAuth client ID/secret), apply the SQL schema from Section 9 (tables, indexes, RLS policies), seed the `resources` table, and set `service_role` key in Vercel env only.
3. Auth flow: Google sign-in button, session cookie server client, protected-route wrapper, redirect chain for first-timers (S1 → S2 → S3/S4 → S5).
4. i18n foundation: dictionaries for `en` and `hi` covering all UI strings before building screens; make every string go through the i18n helper.
5. Screens S1–S5 (landing, language, welcome+assessment, snapshot, dashboard) with the shared component library from Section 13.
6. Check-in feature: question bank JSON (`lib/questions/`), server-computed well-being index, results screen with trend chart.
7. AI chat: `/api/chat` route (streaming NDJSON), system prompt files per language in `lib/prompts/`, conversation list/create/delete, message persistence, safety post-processing + crisis card injection, offline label.
8. Resources page + crisis card component used both in Resources and in-chat.
9. Coping tools library (static content, timers).
10. Settings: profile edit, language change, My Data delete, Delete Account form + 72 h banner + cancel.
11. Background jobs: three cron endpoints with shared secret; verify with manual curl runs.
12. PWA manifest + service worker + offline states.
13. Admin stat views (`/admin/*` behind role gate).
14. Privacy Policy + Terms static pages; safety banner on all routes.
15. Hardening pass: RLS audit, input validation audit, rate limiting, error-boundary screens, accessibility pass.

**Folder structure:**

```
mindease/
├── supabase/
│   └── migrations/       # versioned SQL (CLI + AI-agent workflow)
├── src/
│   ├── app/
│   │   ├── api/          # chat, upload-signature, conversations, checkins, profile,
│   │   │                 # account/{deletion,deletion/severity,deletion/cancel,export},
│   │   │                 # data/purge, monitoring/pass, resources, analytics/event
│   │   └── (routes)/     # onboarding, tools, resources, settings, admin
│   ├── components/       # ui/, chat/, checkin/, resources/
│   ├── lib/
│   │   ├── prompts/      # en.ts, hi.ts (system prompts + severity prompt)
│   │   ├── questions/    # question bank v1
│   │   ├── tools/        # coping tools content
│   │   ├── resources.ts  # seed data mirror
│   │   ├── safety.ts     # sentiment/crisis post-processing
│   │   ├── i18n.ts       # typed dictionary helper
│   │   └── rateLimit.ts  # in-memory LRU limiter
│   └── styles/globals.css
├── public/               # manifest.json, icons
├── sw.ts                 # service worker
└── .github/workflows/    # ci.yml, cron-daily.yml
```

**Coding standards:** TypeScript strict mode; no `any`; every component a function component with explicit props types; all strings through i18n; no direct Gemini/Cloudinary/Resend calls from client code (server routes only); no console-logging of request bodies on sensitive routes; RLS policies ship in the same PR as the tables they protect; ESLint + Prettier; 2-space consistency.

**Component strategy:** Atomic shared components first (Section 13), then screen compositions. Each screen < 250 lines; extract hooks (`useChat`, `useCheckIn`, `useDeletion`).

**State management:** Server components + React Query or plain `useState`/SWR for data fetching; a single `AuthContext` for session; no global store library (Zustand unnecessary at MVP scale).

**Database setup:** Versioned migrations in `supabase/migrations/` containing all Section 9 DDL + RLS policies + seed; applied with `supabase db push`; schema changes committed via the CLI with the AI agent generating SQL (founder workflow).

**Testing approach:** Unit tests (Vitest) for: well-being index computation, crisis post-processing rules, i18n completeness check (every key present in all languages), rate limiter, deletion window math, severity classification rules. Playwright smoke tests for: sign-in → onboarding → check-in → chat send → attach file in chat → delete conversation → request deletion → cancel → data export. No test harness for live Gemini calls (mock the route); CI runs on every PR via GitHub Actions.

**Environment variables (Vercel):**

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY   # server only
GEMINI_API_KEY              # server only
CLOUDINARY_CLOUD_NAME       # server only
CLOUDINARY_API_KEY          # server only
CLOUDINARY_API_SECRET       # server only
RESEND_API_KEY              # server only
CRON_SECRET                 # signed secret for cron endpoints
ADMIN_EMAILS                # comma-separated founder emails (jyotitiwari968538@gmail.com + any others)
SENTRY_DSN                  # optional
```

**Deployment notes:** Connect the GitHub repo to Vercel; set all env vars in the Vercel dashboard (never in the repo); store `CRON_SECRET` in GitHub Actions secrets and schedule the four daily workflows (03:00 IST); review the Gemini and Cloudinary usage dashboards weekly; keep Vercel hobby limits in view (serverless 10 s, 100 GB-hr); if `/api/chat` streaming consistently fails on hobby, the fallback documented in Section 19 item 5 applies. For the PWA, verify the "Add to Home Screen" flow on Android Chrome before announcing.

## 22. Acceptance Criteria

The app is complete (MVP-shippable) when all of the following are true (supplement Section 22 with the TRD's Appendix C hard rules):

1. A new user can sign in with Google, pick a language, complete the welcome mood assessment, and land on a dashboard showing their mood snapshot — all in under 3 minutes, in both English and Hindi.
2. The user can complete a periodic check-in and receive a server-computed well-being index plus a localized AI summary, and see the trend chart update.
3. The user can hold a 24×7 conversation with the AI companion in their chosen language, receive streaming responses, see coping-tool suggestions, and have messages persisted to Supabase retrievable in the chat list.
4. When a user message indicates significant distress, the app responds with the empathetic safety message and displays the crisis resources card with working helpline links/tap-to-call.
5. The Resources page lists all curated Indian helplines and organizations with correct tap-to-call behavior, in the user's language.
6. The user can delete a single conversation and all of their data immediately from Settings, and can request account deletion via the form, see the 72-hour cancellation banner, cancel successfully, and observe full purge within 72 hours (verified by re-login producing a clean profile, including removal of Cloudinary attachments).
7. RLS prevents any authenticated user from reading another user's rows (verified by a two-account test).
8. All API routes reject unauthenticated and malformed requests with localized error states; rate limiting returns calm 429 messages.
9. Gemini free-tier exhaustion and network failures produce graceful degraded states, never raw errors.
10. The app installs as a PWA on Android Chrome, opens offline (cached shell + readable history), and displays the offline send-disabled label.
11. Every UI string exists in all supported languages (automated i18n completeness test passes).
12. Accessibility: keyboard-only navigation reaches every feature; contrast and focus-ring checks pass; screen reader announces streaming responses correctly.
13. Admin can view aggregate stats and manage resources, and cannot view any user's chat or check-in content.
14. Privacy Policy and Terms pages are live, and the safety banner appears on every screen with a one-tap path to crisis resources.
15. A user can attach a PDF or image in chat, see the preview, send it, and receive an AI response that correctly references the file's content.
16. "Download my data" produces a JSON file containing the user's profile, check-in summaries, and full conversation transcripts.
17. The severity pipeline classifies a test deletion (mocked Gemini + Resend) and sends the founder email only when severity is "serious", with the email containing only a summary and at most three short excerpts.
18. Rate limiting returns calm localized 429 messages at the chat cap, and check-in answers older than 30 days are compressed to summaries with raw detail removed.

## 23. Future Enhancements

1. **Crisis escalation with consent:** Opt-in framework for notifying a trusted contact or counselor when severe distress is detected — requires explicit consent UX, legal review, and DPDP-compliant data handling (and should reconsider whether the deletion-window severity pipeline remains founder-only or becomes a consented feature).
2. **Native Android app:** Wrap the PWA in TWA (Trusted Web Activity) or build React Native; publish on Google Play (~$25 one-time fee).
3. **Gentle engagement:** Opt-in push notifications, check-in streaks, and mood-based encouragement (explicitly skipped in MVP; add only if retention data justifies).
4. **More languages:** Tamil, Telugu, Kannada, Marathi, Bengali — extend the question bank, prompts, and dictionaries.
5. **Weekly insight digest:** Opt-in in-app (later email) summary of mood trends with AI observations.
5b. **Cloudinary hardening at scale:** switch from server-issued signatures to browser-direct signed uploads with per-user quotas if attachment volume grows; promote the rate limiter to Redis-backed (`upstash/ratelimit` free tier) once distributed-instance imprecision matters.
6. **Institutional pilot:** School/university dashboards with aggregate (never individual) analytics, requiring a separate consent and governance framework.
7. **Journaling module:** Private daily journal with optional AI reflection (encrypted notes, user-owned keys).
8. **Peer-safe community:** Moderated support groups — deferred until trust, safety tooling, and moderation capacity exist.
9. **Voice interaction:** Speech-to-text input and AI voice responses for accessibility.
10. **Wearable signals:** Optional integration with step/sleep data for passive well-being context (consent-gated).
11. **Therapist directory:** Verified, free/low-cost counselor listings with booking — a natural revenue-neutral extension consistent with the free-for-users ethos.
12. **Founder cost controls:** Upgrade path documentation (Vercel Pro, Gemini paid tier) triggered automatically by usage thresholds.

---

*Prepared by Manus AI — Product Requirements Document for MindEase, v1.1, updated to remain fully consistent with the companion MindEase_TRD.md v1.0. All decisions marked as founder-directed reflect explicit answers given during the requirements clarification and TRD discovery phases; items noted as "flagged for review" (the silent deletion-window monitoring, the severity-analysis email, and minor-user privacy) should be validated with legal counsel before public launch.*
