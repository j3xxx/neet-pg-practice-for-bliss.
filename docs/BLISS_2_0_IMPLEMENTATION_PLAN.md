# Bliss Studio 2.0 — Implementation Plan

## Product direction
- Redesign direction: evolution-plus.
- First priority: dashboard.
- Scope: the complete existing website.
- Preserve the Bliss identity, existing accounts, question bank, study history, bookmarks, mistakes, flashcards, mock history, clinical-case results, mood history, and cloud sync.
- Improve the existing application incrementally. Do not replace the working app with a new framework as a first step.

## Repository audit — 2026-12-03
- The application is currently a single-page HTML application centered on `index.html`.
- The page contains a large inline stylesheet, the question bank, application logic, and additional injected styling/assistant scripts.
- The app has 19 subject categories and existing views for practice, daily challenge, planner, roadmap, flashcards, bookmarks, mistakes, spaced review, mock exams, progress, performance coach, clinical cases, and study tools.
- Study state is stored locally under `ponnu-neetpg-v2`.
- Signed-in cloud progress is read from and written to the Supabase `user_progress` table, keyed by the authenticated user ID.
- Bliss AI is implemented through the authenticated Supabase Edge Function `bliss-ai`; its OpenAI key is read server-side from an environment secret.
- The app has a floating mobile navigation dock and a Serene-inspired dark visual layer.
- The current UI contains multiple successive style overrides. Consolidation should be gradual and regression-tested.
- The planner's UI copy says its progress does not sync, but the main cloud backup serializes the shared `saved` object. Verify behavior and correct stale copy rather than introducing a second storage system.
- A SQL migration was not found at the initially checked conventional path. Inspect Supabase schema/RLS setup before any database changes.
- Live-site inspection through the available web preview was unavailable; do not treat repository inspection as a live browser QA pass.

## Phase 1 — Dashboard
1. Build a personalized dashboard using real saved state only.
2. Surface actual attempts, accuracy, bookmarks, mistakes, due reviews, daily planner completion, and weakest subjects only when enough attempts exist.
3. Add direct actions to existing practice, review, planner, clinical-case, flashcard, and mock-exam views.
4. Keep the mood check-in and cloud account controls accessible.
5. Retain all existing study modules and question data.
6. Ensure empty states are honest and useful; never fabricate streaks, scores, or study history.

## Phase 2 — Navigation and design system
- Establish a compact token layer for surfaces, text, borders, accents, spacing, radii, focus rings, and motion.
- Keep the charcoal/Serene identity with the Bliss warm gradient accents.
- Improve responsive navigation and reduce horizontal navigation overload.
- Standardize cards, buttons, inputs, badges, loading, empty, and error states.
- Respect reduced-motion preferences and keyboard focus.

## Phase 3 — Learning workflows
- Improve question review and explanations without changing answer keys.
- Add confidence tracking only with a versioned data shape and backward-compatible defaults.
- Improve revision queue visibility and scheduling.
- Improve planner clarity and ensure local/cloud persistence messaging is accurate.
- Improve mock exam result review and clinical-case progression.

## Phase 4 — Analytics and Bliss AI
- Derive analytics from recorded events only; clearly label estimates.
- Review AI context for accuracy, privacy, request validation, rate limiting, and backend-only secrets.
- Keep AI access authenticated and user data isolated.
- Do not add unsupported medical claims or label generated questions as official PYQs.

## Phase 5 — Quality and release
- Test existing and new flows on narrow mobile and desktop widths.
- Verify sign-in, sign-out, local persistence, cloud restore, cloud save, and multi-device behavior.
- Check keyboard navigation, visible focus, contrast, reduced motion, and accessible names.
- Run automated checks where a local runtime is available and manually verify key journeys.
- Deploy only after review; preserve a rollback path.

## Non-negotiable safeguards
- No destructive database migrations.
- No resetting or overwriting user progress.
- No API secrets in frontend code.
- No unverified claims that a feature is deployed or tested.
- Work on the `bliss-2.0/dashboard-foundation` branch until changes have been reviewed.


## Progress update — 2026-12-03
### Dashboard foundation committed on `bliss-2.0/dashboard-foundation`
- Added a dashboard section after the existing hero.
- Reused the existing mood check-in and live question-stat elements rather than duplicating their state.
- Added a daily planner summary, due-review count, mistake count, clinical-case history, subject focus areas, and quick actions.
- Added direct dashboard actions for existing views and the Bliss AI launcher.
- Focus areas are shown only for subjects with at least two recorded attempts; no scores or streaks are fabricated.
- Corrected the planner's stale sync note to explain that the saved plan is included in the account backup when cloud sync is connected.
- Added this implementation plan to the repository.

### Static checks performed
- All five inline JavaScript blocks pass syntax compilation.
- All dashboard actions except the Bliss AI launcher map to existing application views.
- New dashboard root and slot IDs are unique in the source.
- The source-level duplicate-ID scan also finds repeated IDs in existing dynamic templates; these need runtime DOM verification rather than being treated as confirmed duplicate rendered elements.

### Not yet verified
- Live browser rendering and mobile interaction.
- Authenticated cloud restore/save and multi-device conflict behavior.
- Supabase table schema and Row Level Security policies.
- Full accessibility, performance, and regression testing.
- Production deployment.

Do not merge or deploy this branch until the remaining checks are completed.
