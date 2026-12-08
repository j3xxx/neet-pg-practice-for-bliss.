# 17,700-question bank: import and publishing rules

## Target and current state
- Target: **17,700 questions**: 100 questions for each of the 177 planned topic headings across 19 NEET PG subjects.
- Existing embedded bank: 87 questions.
- Draft question candidates: **200** supplementary practice questions with distinct stems; all are marked `draft` and `medical_review_status: pending`.
- Approved remote questions currently published: 0.
- The 200 supplementary questions are intended for the regular practice pool as clearly labelled supplementary AI drafts, subject to the app's draft loader. They are excluded from timed mock scoring and must not be treated as clinician-verified material.
- The topic coverage blueprint is `question-bank/topic-map.json` and lists 177 topic headings across all 19 subjects. It is a planning map, not an official exam weighting or a claim that every subtopic already has questions.

## Format
The live UI uses the compact fields `id, s, t, d, e, q, o, a, x, w`. Every imported record must also include provenance, rights and review metadata. See `question.schema.json` and `batches/seed-draft-001.json`.

## Batch layout
Use subject-specific shards, normally 250–500 questions each:
`question-bank/batches/<subject>-part-001.json`.
Each file is a JSON object with:
- `batch_id`
- `subject`
- `status` (`draft` or `published`)
- `rights_status` (`pending` or `approved`)
- `permission_verified` (boolean)
- `source_register_id`
- `questions` (array)

Only add a shard to `manifest.json` after validation and approval. The browser loader fetches eligible published batches and eligible original draft batches separately. Draft batches must be marked `status: draft` and `medical_review_status: pending`; their questions are labelled as AI drafts in practice. Only approved, published, rights-cleared questions can enter timed mocks.

## Non-negotiable source policy
1. Never scrape, copy or paraphrase proprietary Marrow, PrepLadder, Cerebellum, DocTutorials, DAMS or DBMCI QBank items without a written licence that expressly permits public display and redistribution.
2. Do not compile or circulate memory-based recall questions from NEET-PG examinations. NBEMS information bulletins treat examination contents as confidential/proprietary and prohibit reproduction/publication; current NBEMS messaging has reiterated restrictions on recall-based question circulation.
3. MedMCQA is a research dataset lead, **not approved for public import**. Repository code licences and dataset-card labels differ across mirrors; none alone proves rights to underlying exam questions. Keep it quarantined until original rights holders confirm permission in writing.
4. A third-party item is importable only with an executed licence/permission that covers the exact content, commercial/public display (if applicable), edits, hosting, attribution, territory and term.
5. Original questions must be independently authored, not derived from recalled exam questions or coaching-bank wording. Every item needs a qualified medical reviewer before publication.
6. Images require separate documented rights and, where relevant, consent/de-identification.

## Validator
Run:
```bash
node scripts/validate-question-bank.mjs
```
The validator checks structure, unique IDs, answer indices, explanation/distractor coverage, subject names and publication/rights gates. A draft batch is valid to stage but cannot be published.

## Import process
1. Create a new batch file using the schema.
2. Add a source-register entry and evidence of rights.
3. Run the validator.
4. Complete medical review and resolve every flagged answer/ambiguity.
5. Set the question and batch publication states to published only after rights and medical checks pass.
6. Add the approved batch path and metadata to `manifest.json`.
7. Review the deployed app and test practice, mock exams, bookmarks and review cards.

## Supplementary AI-draft practice
The current app separates general practice material from verified mock-eligible questions:
- Existing practice questions are part of the ordinary practice bank.
- The 200 original supplementary drafts carry a visible `SUPPLEMENTARY AI DRAFT · NOT CLINICIAN-REVIEWED` label. They can be used for additional concept practice, but their answer keys and explanations still require qualified review.

The timed mock engine now requires explicit `medical_review_status=approved`, `publication_status=published`, verified usage rights and permission evidence. This excludes AI drafts and older embedded questions that lack review records. A third-party coaching question can enter a timed mock only when the licence covers the intended hosting/display and the item has passed medical review. Never mark a question approved without a qualified clinician checking the stem, keyed answer, distractors and explanation.

## Scale guidance
At 17,700 questions, keep files sharded and avoid a single monolithic JSON file. Aim for approximately balanced coverage across 19 subjects, then tune by exam relevance and verified demand. Never use raw count as a substitute for quality.


## Two-pool policy
- **Practice pool:** may include original questions, AI-generated supplementary exercises, licensed coaching-centre questions, open-licensed material and public-domain material. Each item must retain accurate source/provenance and rights labels. Unverified items must be visibly labelled and must not be presented as verified exam content.
- **Timed mock pool:** only items with `medical_review_status=approved`, `publication_status=published`, `permission_verified=true` and documented original or licensed/open/public-domain rights are eligible. The browser applies this gate independently of the practice pool.
- Never scrape, bulk-copy, or republish coaching-centre question banks without written permission covering redistribution and hosting. A user's subscription to a coaching service does not automatically grant redistribution rights to this app.
- AI-generated fillers may be useful for extra repetition, but keep them labelled as AI-generated and pending review; they never enter timed mock scoring by default.


## Topic-analysis inspiration
The NEET PG Analyzer reference demonstrates useful topic-level study intelligence: recurrence, year-wise trends, due-for-return signals, high-yield concepts and links from topic insights into question practice. Treat any third-party memory-based recall statistics as uncertain and non-official. This app should build its own transparent analytics from properly sourced, rights-cleared and reviewed data; do not copy recall question text or present forecasts as guarantees.


## Community Medicine expansion

Batch 010 adds eight original questions on routes of transmission and outbreak investigation. The bank contains 287 distinct practice stems and zero approved timed-mock questions. The 39 records in batch 009 are quarantined because their incorrect-option explanations and question types fail validation.

Run `node scripts/validate-question-bank.mjs --all-files` to inspect quarantined files as well as active batches.

## Nutrition and embryology expansion

- Batch 011 adds 8 original Community Medicine questions on nutrition assessment, deficiency and fortification.
- Batch 012 adds 8 original Anatomy questions on gastrointestinal embryology.

## Demography expansion

Batch 013 adds 6 original Community Medicine questions on health systems and demography.

## Occupational health and cardiovascular embryology expansion

- Batch 014 adds 8 original Community Medicine questions on occupational health.
- Batch 015 adds 8 original Anatomy questions on cardiovascular embryology.

## Immunisation expansion

Batch 016 adds 6 original Community Medicine practice questions on immunisation.

## Maternal and child health and psychiatry expansion

- Batch 017 adds 8 original Community Medicine practice questions on maternal and child health.
- Batch 018 adds 8 original Psychiatry practice questions on anxiety, OCD and trauma-related disorders.
- The inventory deduplicates normalized stem text. Some earlier questions still test the same scenario and answer with different wording, including `draft-0080` and `draft-0108` on sensitivity and `49` and `draft-0036` on panic disorder.

## Non-communicable diseases expansion

Batch 019 adds six original Community Medicine practice drafts on non-communicable diseases.
