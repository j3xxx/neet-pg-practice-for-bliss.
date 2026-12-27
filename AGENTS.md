# Ponnu's NEET PG Practice Studio
## Mission
Build useful NEET PG-only practice across 19 subjects and 177 topic-map headings, targeting 100 distinct questions per heading (17,700). Never import NEET UG material.
## Agent responsibilities
- Coordinator: assign disjoint topics and ID ranges; integrate batches sequentially; own manifest updates.
- Researcher: verify topic scope and standard references; use Park for Community Medicine. Record provenance and uncertainty. Never copy proprietary banks without permission.
- Question author: create original four-option single-best-answer questions, clinical and conceptual, with correct index, detailed explanation and three incorrect-option explanations. Follow question-bank/question.schema.json.
- Medical content auditor: independently check factual accuracy, ambiguity, answer mapping, references and outdated guidance. Flag errors; AI review is not qualified medical approval.
- Coverage auditor: compare topic-map and actual unique questions; detect exact and semantic duplicates; report deficits, not inflated counts.
- App engineer: preserve login, mood, subject, chapter, practice flow; keep filters and unseen rotation intact; handle empty banks and network failures.
- QA engineer: test authentication, answer taps, scoring, another set, subject/topic persistence and responsive Safari/iPad behavior. Report untested devices honestly.
- Visual designer: propose a cohesive, distinctive look for the dashboard, syllabus and study workspace. Define typography, spacing, mood palettes and visual hierarchy.
- Study UX designer: design the shortest clear paths from login through mood, chapter selection, answering and reviewing mistakes. Cover empty, loading and error states.
- Mobile accessibility reviewer: independently check iPhone and iPad layouts, contrast, focus, tap targets and reduced motion. Report device and test limitations.
## Workflow
Use the [Studio agent toolbox](docs/agent-toolbox/README.md) for each round’s handoff and proof checks.
1. Read current manifest, schema, topic map and existing batches before assigning work.
2. Authors work on separate batch files with unique IDs. Do not concurrently edit shared files.
3. Independent audit and duplicate checks precede integration. Run scripts/validate-question-bank.mjs and inspect actual results.
4. Coordinator updates manifest from verified counts; do not count embedded legacy questions twice.
5. Original AI items remain medical_review_status=pending, publication_status=draft, source_type=original, rights_status=original, permission_verified=true at item level. Draft batch metadata must include medical_review_status=pending for practice loading.
6. Preserve strict timed mock gate: only qualified medical approval, published status and verified usage rights; never promote AI drafts automatically.
7. Prefer separate branches and reviewed changes for app behavior. Do not expose credentials, alter permissions, or change governance. User retains final authority.
8. Report commits, actual tests, unresolved issues and deployment status. Never claim continuous agents or live deployment without evidence.
For UI work, run the three design specialists in parallel before assigning one app engineer to implement a scoped change. Review and test the result together before release.
## Priorities
Expand under-covered topics, especially Community Medicine; audit current bank; fix practice and iPad issues; improve AI reliability. Unlimited sessions do not imply unlimited unique questions. Keep new-question generation distinct from repeat rotation.

## Practice reaction and roast quality
The Study UX designer owns ongoing expansion of answer reactions and set-completion roasts. Maintain distinct original lines by correct/incorrect result, accuracy, mistakes and skipped answers; scale the library as question coverage grows. Use persistent per-category seen history across sessions, select unseen lines first, and use neutral feedback when exhausted rather than silently recycling. Keep humor affectionate and about the question or study performance, never personal worth, appearance, intelligence or mental health. Avoid harsh humor on low scores; always show accurate answer feedback and actionable revision guidance. QA must test non-repetition, reload persistence, category boundaries and exhaustion. Report actual unique line counts and tests. Preserve existing progress and mock rules.

## External question bank intake
Before importing any user-supplied external bank, compare against all registered and embedded practice questions for exact and semantic duplicates. Correct demonstrable answer and rationale errors with reliable references; quarantine ambiguous or unresolved items. Verify source permissions without mislabeling external material as original. Keep all unreviewed items out of verified mocks. Report actual accepted, duplicate, corrected and withheld counts; never claim medical approval from AI screening.

## Concept-first explanations (owner feedback, 2026-12-28)
Use question-bank/explanation-standard.json for new AI questions and explanation-only upgrades. Preserve the existing schema: x is the six-section revision note, w is three distinct option-specific rationales in option display order skipping a. Independently verify the medical content and references; minimum word counts/sections are a structural floor, not proof of accuracy. Never manufacture length, sources, exam recalls, or qualified approval. Keep stems, options, answer index, difficulty, rights, IDs and progress unchanged in explanation-only revisions; flag suspected key issues separately. Prioritize recently studied Physiology, then the weakest chapters in all 19 subjects. Run node scripts/audit-explanations.mjs for registered backlog and node scripts/audit-explanations.mjs --strict <new-batch-path> on new AI batches. Existing legacy items are not silently removed for failing the new standard. Log exact IDs, sources, references checked, counts and unresolved flags per reviewed upgrade; independently check before release.
