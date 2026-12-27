# Release checks and handoff

Before assigning work, record the base SHA, owner, files, expected behavior, and reviewer. For each applicable check, report PASS, FAIL, or NOT VERIFIED with a command, test result, or deployment URL. A check run with mock authentication proves browser behavior under that setup. State explicitly whether a physical device or a signed-in production session was used.

| Change | Proof |
| --- | --- |
| Sign-in or recovery | At phone and tablet widths, submit each affected form and confirm the expected state. Test with mock auth when a production test account is unavailable. Confirm the form fits without horizontal overflow. |
| Header, profile, or dialogs | Scroll at a phone viewport and confirm the header stays at the top. Open the profile menu and verify its position relative to the header. Open mood and study setup dialogs and verify with browser hit testing that the header, profile, dock and AI launcher do not intercept the dialog controls. |
| Practice | Follow sign-in through mood, subject and chapter. Choose a wrong option and a correct option, verify feedback and single-count scoring, then verify another set preserves filters and uses unseen questions first. |
| Questions | Run `node scripts/validate-question-bank.mjs`. Independently check keys and distractors, check exact and near duplicates, and update manifest totals from actual inventory. Drafts must stay practice-only. |
| AI function | Run success, timeout, provider outage and quota response tests with mocks where available. Check the deployment workflow for the merge SHA and report whether a real authenticated reply was verified. |
| Production | Check Vercel's production alias against the merge SHA. Fetch changed public files and compare content or hashes to the tested files. |

## Report

- Change and link to the PR or commit
- Checks passed, failed, or unavailable, with evidence
- Practice and approved mock counts when the bank changes
- Deployment or remaining blocker

## Corrections

- 2026-12-07. The mobile profile header and AI launcher could sit above the study setup dialog. Check stack order and test which element the browser actually hits, including after scrolling.

## Explanation quality gate
For new AI batches, run `node scripts/audit-explanations.mjs --strict <batch-path>` in addition to the normal validator. For existing-bank explanation revisions, check the edited records against the same standard and compare before/after records excluding x and w; no unrelated field or question count may change. The non-strict audit is a backlog inventory, not proof of correctness. Verify every section and each distractor against reliable references and independently screen before integrating. Record a source/ID ledger and distinguish structural passes from qualified medical review.
