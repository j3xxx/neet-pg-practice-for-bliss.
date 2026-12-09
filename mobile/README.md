# BLISS Medical — isolated mobile foundation
Development preview, not a releasable medical question bank. Working name and app ID are provisional; verify trademark and bundle ID availability before registering them.

## Build
Use Node 22+ and the platform toolchains required by Capacitor 8. From this directory: `npm install`, `npm test`, `npm run build`. Then `npm run native:android` or `npm run native:ios` once on a suitable development machine; `npm run native:sync` for subsequent web asset updates. Generate and review the dependency lockfile before CI/release. Native projects are not yet generated or tested. The public shell is intentionally separate from the existing web app. No production deployment, developer registration or paid service is authorised.

## Release gates
- Build reusable study components and a server-authorised, rights-cleared public catalog. Never bundle private progress, personal names, pending-rights PDF adaptations, service keys, or unreviewed mock items.
- Separate public and private identity, data, permissions, analytics and deployment; migrate no existing learner data without consent.
- Implement account deletion, privacy disclosures, safe educational claims, accessibility, offline storage and real iPad/iPhone/Android testing.
- Use StoreKit and Google Play Billing for digital subscriptions unless a specific approved regional exception applies. Verify purchase tokens and entitlements server-side, handle expiration, refunds, restore and cancellation. No client-only paywall.
- Qualified medical review and documented redistribution rights before offering public paid educational content. Never present draft answers as verified.
- Public release requires owner's explicit approval of fees, final branding, pricing, terms and store submissions.

## Business hypothesis (not active)
Free tier: limited practice. Proposed premium: INR 299 monthly / INR 1,999 yearly, subject to demand and cost validation. Model store fee at 15% only where eligible. Budget AI limits, medical review, support, taxes, hosting and refunds before charging. Start with a small consenting beta cohort; track retention, question accuracy reports and willingness to pay, not personal health data. No ads or purchases in this preview.

References: https://capacitorjs.com/docs/getting-started ; https://developer.apple.com/app-store/review/guidelines/ ; https://developer.apple.com/app-store/small-business-program/ ; https://support.google.com/googleplay/android-developer/answer/9858738 .

## Interactive practice milestone
Three explicitly non-medical fixtures demonstrate practice, wrong-answer feedback, skipping, scoring and local-only progress. The public medical catalog remains disabled. A separate selection engine rejects unreviewed, unlicensed and duplicate questions; these client checks are defense in depth, not a substitute for server-authorised publication. No payments or account services are integrated. Demo content must be removed from the release build. Tests cover core logic; device and signed builds remain pending.

## Visual system milestone
Four hash-routed screens (Today, Subjects, Practice, Progress), a responsive bottom navigation, accessible focus indicators, reduced-motion handling and local demo statistics. Working visual identity only; trademark not checked. Practice remains non-medical; no new data collection, paid features or live-site changes. Route and DOM-contract tests are included; browser/device visual verification remains pending.

## Reference-led design revision
Dark default with an optional persistent light theme; high-contrast lemon, cyan, mint and lilac cards; editorial headings, circular arrows, compact floating navigation, and actual local demo coverage (no fabricated chart or cohort data). Subject selection still awaits public content clearance. This revision changes the public mobile preview only; native and browser visual testing are still pending.

## Public catalog and account preparation
Added a fail-closed release packet validator, synthetic tests, and an unapplied SQL migration for isolated student progress. No medical items were approved, copied, or released; no account service is connected. All review and rights record IDs require independent verification. The preview still uses only its non-medical demo and keeps purchases disabled.

## Adaptive revision milestone
The non-medical demo now schedules incorrect and skipped items immediately, and correct answers at 1, 3, 7, 14 and 30 days (fixed 24-hour intervals). A local revision queue, accuracy excluding skips and due counts use real demo attempts. Review history is stored with the existing local progress record; older records remain readable. This is a simple heuristic, not a clinically validated learning algorithm. Bundled demo assets require no remote question service; installable native and offline device tests remain pending. No medical content, notifications, cloud accounts or billing are enabled.

## Installable web preview
Added a scoped web app manifest, original SVG preview icon, and service worker that caches only explicit non-medical preview assets. The worker excludes private-site root, API and other requests. Native app assets are bundled separately. First online visit and service worker activation are required; access protection, iOS icon appearance and actual offline installation remain device/browser verification items. No production release or billing changes.

## Native preview CI
The branch-only `BLISS Mobile Native Preview` workflow runs on standard public GitHub runners, with read-only permissions, no signing credentials or production deployments. It runs existing Node tests and the isolated web build, generates Capacitor platform wrappers, attempts an Android debug APK and verifies its signature, and attempts an unsigned iOS simulator compile. Successful Android artifacts expire after two days. These are internal non-medical prototypes, never store release builds. The simulator build is not installable on a physical iPhone. Dependencies are still resolved from the existing version ranges; review and commit a lockfile before release. Check the actual Actions result and artifact existence before claiming a build succeeded. Native device testing, signed iOS distribution and store registration remain separate gates.
