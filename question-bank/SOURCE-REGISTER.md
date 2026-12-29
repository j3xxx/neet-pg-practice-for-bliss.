# Source and permissions register

Research date: 6 December 2026. Statuses below are conservative publication decisions, not legal opinions.

| Source | What is publicly visible | Rights / policy finding | Decision |
|---|---|---|---|
| NBEMS NEET-PG information bulletin | The NEET-PG 2022 bulletin, clause 9.7, says exam contents are confidential, proprietary and owned by NBEMS, and prohibits candidates from reproducing, transmitting or publishing any part of the exam. | Official exam-content restriction. The exact current-year bulletin and applicable terms must be checked for each exam cycle. | **Do not ingest recalled exam questions.** Use official content only if NBEMS expressly releases it with reuse permission or grants a written licence. |
| NBEMS NEET-PG 2026 recall warning (reported 2026) | NBEMS warned candidates/faculty/coaching stakeholders against discussing, soliciting, compiling, reproducing or circulating recall/memory-based questions. | Reinforces that recall-based collections are not a safe content source. | **Excluded.** No memory-based NEET-PG question archive in this project. |
| MedMCQA (original project/GitHub) | Research dataset described as 194k+ medical entrance MCQs; includes NEET-PG/AIIMS-PG-related content. GitHub repository contains an MIT licence file. | The MIT file is not enough to prove that underlying exam question text is licensed. Hugging Face mirrors have inconsistent licence metadata (including CC BY-SA 4.0 on one mirror and MIT labels on a repackaged benchmark). Dataset provenance and underlying exam terms remain unresolved. | **HOLD / quarantine.** Do not publish or bulk-import until original authors/rightsholders confirm in writing that the exact question text, options and explanations can be redistributed in this app. |
| Marrow | Commercial QBank advertised publicly. | Proprietary product content; no reuse permission found. | **Excluded unless licensed in writing.** |
| PrepLadder | Commercial QBank advertised publicly. | Proprietary product content; no reuse permission found. | **Excluded unless licensed in writing.** |
| Cerebellum | Commercial faculty-curated QBank advertised publicly. | Proprietary product content; no reuse permission found. | **Excluded unless licensed in writing.** |
| DocTutorials | Commercial QBank advertised publicly. | Proprietary product content; no reuse permission found. | **Excluded unless licensed in writing.** |
| DAMS / DBMCI | Commercial coaching question-bank products. | No public redistribution licence found. | **Excluded unless licensed in writing.** |
| Public GitHub / Telegram / recall PYQ archives | Third-party collections may be searchable/downloadable. | Public availability does not establish copyright permission; recall content may also conflict with NBEMS confidentiality terms. | **Do not ingest by default.** |
| Careers360 and other education portals | Public articles, paper summaries and answer resources. | Website content and question text are not automatically reusable. | Use for research/reference only; obtain permission for republication. |
| Dr Divilabs physician-authored NEET-PG bank | Public page advertises a licensable bank and mentions legal sign-off still in progress / rolling availability. | Potential licensing lead only; live availability, count, chain of title, licence scope and final legal clearance need direct verification. | **Contact / due diligence pending.** No content imported. |
| Project-original questions | Independently authored for Ponnu's project. | Project can control publication rights subject to originality and review. | Eligible after medical review and internal approval. |

## Evidence links
- NBEMS NEET-PG 2022 Information Bulletin (clause 9.7): https://nbe.edu.in/IB/Information%20Bulletin%20NEET-PG%202022%20-%20Final%20Version%20for%20NBEMS%20Website.pdf
- NBEMS notice on false claims of access to NEET-PG 2024 questions: https://natboard.edu.in/viewNotice.php?NBE=Vmc4RW02ZUlBa1hKQXR2aXZlc29MUT09
- MedMCQA project repository: https://github.com/medmcqa/medmcqa
- MedMCQA dataset mirror / card (CC BY-SA 4.0 label): https://huggingface.co/datasets/araag2/MedMCQA
- MedMCQA repackaged benchmark (MIT label): https://huggingface.co/datasets/Layered-Labs/benchbase-medmcqa
- Physician-authored licensing lead: https://drdivilabs.com/medical-education/
- Careers360 PYQ information page: https://medicine.careers360.com/articles/neet-pg-question-paper

## Required permission evidence fields
For each third-party licence, record licensor legal name, proof of ownership/authority, exact asset scope, redistribution/public-display rights, commercial-use rights, derivative/editing rights, attribution, territory, term, termination, warranties, indemnity, image rights and signed contract location. Do not mark `permission_verified=true` until reviewed and approved.

## Original practice batches

- `PROJECT-ORIGINAL-011` — 8 independently authored draft questions in `draft-community-nutrition-011`. Individual items document references used for fact checking. Original item text is eligible for labelled practice pending qualified medical review.
- `PROJECT-ORIGINAL-012` — 8 independently authored draft questions in `draft-anatomy-gi-embryology-012`. Individual items document references used for fact checking. Original item text is eligible for labelled practice pending qualified medical review.
- `PROJECT-ORIGINAL-013` — 6 independently authored draft questions in `draft-community-demography-013`. Individual items document references used for fact checking. Original item text is eligible for labelled practice pending qualified medical review.
- `PROJECT-ORIGINAL-014` — 8 original practice drafts on occupational health. Item references document the sources used for fact checking. Qualified medical review is pending.
- `PROJECT-ORIGINAL-015` — 8 original practice drafts on cardiovascular embryology. Item references document the sources used for fact checking. Qualified medical review is pending.
- `PROJECT-ORIGINAL-016` — 6 original practice drafts on immunisation. Item references document the sources used for fact checking. Qualified medical review is pending.
- `PROJECT-ORIGINAL-017` — 8 original practice drafts on maternal and child health. Item references document the sources used for fact checking. Qualified medical review is pending.
- `PROJECT-ORIGINAL-018` — 8 original practice drafts on anxiety, OCD and trauma-related disorders. Item references document the sources used for fact checking. Qualified medical review is pending.
- `PROJECT-ORIGINAL-019` — 6 original practice drafts on non-communicable diseases. Item references document the sources used for fact checking. Qualified medical review is pending.

- `OWNER-ANATOMY-PACK-DISTINCT-20261212` — Retained the 335 active owner-authorized Anatomy records with stable IDs from the existing 2,140-record pack. Source SHA-256: d55088666d4bad8f4bc975c9b84c925a56f76706d5fd63d8191553f40ec072da. The original file is preserved; 1,804 redundant records and one embedded overlap are excluded from the registered derivative. Item rights remain permission_pending and unverified; the two short rationales were expanded using cited anatomy references. This is structural/source screening, not qualified medical approval or clearance for timed mocks.

- `PROJECT-ORIGINAL-DRAFT-CLINICAL-PSYCHOSIS-20261210-1923-SCREENED` — 5 original Psychiatry drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-clinical-psychosis-20261210-1923.json` (SHA-256 e9e47102520bc9a3991835b4ebe66028831ee7838bb6ce986521b06c1719d418). Original staging preserved. Withheld overlapping candidates; listed IDs and scope in the derivative batch. Qualified medical review pending.

- `PROJECT-ORIGINAL-DRAFT-CLINICAL-PSYCHOSIS-20261210-0227-SCREENED` — 2 original Psychiatry drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-clinical-psychosis-20261210-0227.json` (SHA-256 150179105d89f7de3b7eeb7b3fdcda8d2beda992f4c5ead6955e5ad6863df474). Original staging preserved. Withheld overlapping candidates; listed IDs and scope in the derivative batch. Qualified medical review pending.

- `PROJECT-ORIGINAL-DRAFT-PRECLINICAL-MYCOLOGY-20261212-041-SCREENED` — 6 original Mycology drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-preclinical-mycology-20261212-041.json` (SHA-256 41fcc3d5ad01e3a8309b2e7d153c7a95a5e5ce6e7810c1400d6440620a109c9d). Stable IDs and answer keys preserved. Original staging retained; qualified medical review pending, practice only.

- `PROJECT-ORIGINAL-DRAFT-PRECLINICAL-MYCOLOGY-20261212-042-SCREENED` — 6 original Mycology drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-preclinical-mycology-20261212-042.json` (SHA-256 b04ac097df111e5acb113f8c6a0122235778c0d425f4ca2708c819c9b92dbf16). Stable IDs and answer keys preserved. Original staging retained; qualified medical review pending, practice only.

- `PROJECT-ORIGINAL-DRAFT-BACTERIOLOGY-20261209-A-SCREENED` — 12 original Bacteriology drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-bacteriology-20261209-a.json` (SHA-256 d7329244cea909fa4fa16708707e2562530e477caa6e2e1d32bec5f92c4b7e8c). Stable IDs and keys preserved; source references refined. 0 overlapping items withheld, original staging preserved. Practice only; qualified medical review pending.

- `PROJECT-ORIGINAL-DRAFT-RENAL-PHYSIOLOGY-20261209-A-SCREENED` — 11 original Renal physiology and acid-base drafts independently source-screened on 2026-12-12 from `question-bank/staging/draft-renal-physiology-20261209-a.json` (SHA-256 1b3f44b1ca802fb232383bb3fc5eda9dcdf1a922537bc5aafd3538c89b1cd063). Stable IDs and keys preserved; source references refined. 1 overlapping items withheld, original staging preserved. Practice only; qualified medical review pending.

- 2026-12-12 targeted polio practice audit: existing `draft-community-infectious-epi-pdf-023.json` (original pre-edit SHA-256 a9b19a2d15d375d3a75df583a88ae79e5cbdb113418069b038b5b3d22755e100). Four items screened against WHO AFP guidance, WHO polio fact sheet, CDC Pink Book/meningococcal surveillance and GPEI vaccine options; corrected the asymptomatic fraction (Q70), clarified the denominator and WHO estimate (Q81), and qualified OPV shedding/IPV mucosal effects (Q82); Q67 key unchanged. All original IDs and answer indices preserved. No new questions or approval claimed.

- `PROJECT-ORIGINAL-DRAFT-AUTOGEN-PILOT-CHATGPT-RESPIRATORY-20261209-SCREENED` — 8 original Respiratory physiology drafts independently source-screened on 2026-12-12 by a separate AI reviewer from `question-bank/staging/draft-autogen-pilot-chatgpt-respiratory-20261209.json` (SHA-256 ec21a82b6436cb4f9ae4867c78cd74d21580904af9790bc66e2ad520ff8f0afb); keys and IDs retained, one stem precision correction. Original staging preserved; no Gemini calls. Practice only, qualified medical review pending.

## Completed staging overlap checks (2026-12-12)

- `staging/draft-anatomy-gi-owner-20261211-a.json` — SHA-256 `27fd0869463568280930c8fc96952bb5a7d0793bdb727fb84e71d645f109b282`. All ten stems and keyed option texts match existing `anat-gi-bulk-20261211-003` through `-012`. Retain the active IDs and the untouched source, no duplicate registration.
- `staging/owner-physiology-005-dedup-20261209.json` — SHA-256 `e8fc8df668665aec575c8744a1b2e30cd4911d4650fb9b3a23a89e2528749fbd`. All fifteen stems and keyed option texts match `phys-owner100-20261209-` IDs with suffixes 0078, 0079, 0080, 0081, 0082, 0083, 0084, 0088, 0089, 0091, 0092, 0093, 0094, 0096 and 0097. Keep the existing registered IDs, preserve staging and its pending rights status.
- `staging/draft-clinical-mood-20261211-0826.json` — SHA-256 `2acf7e635449085aae78c236f0ed654b49053e15efa78dab71326adb9bc9724a`. Eight overlapping learning objectives, in source item order: `psy-original-20261212-jkv-023`, `-024`, `-025`, `psy-original-20261212-b2-022`, `psy-original-20261212-jkv-088`, `psy-original-20261212-b2-087`, `-030`, `-021`. Item 6 reverses the question/answer direction but repeats the lamotrigine serious rash/titration concept. Hold all eight outside the registered bank. This is a duplicate decision, not medical approval or an independent medical audit.

- 2026-12-12 targeted post-import audit: `draft-community-infectious-epi-pdf-023.json` pre-edit SHA-256 b388330d45315bdab2e763a5718cbd7b37ca0cabfdaa25ba567dbf9a1590876d. Q71 now distinguishes classical particle-size teaching from WHO 2024 continuum terminology; Q78 specifies WHO 2024 HIV PEP timing and avoids unsupported absolute claims about viral integration. Original IDs, answer positions and practice-only status preserved. Two corrected items, zero new questions; no qualified medical approval.

## Targeted registered-bank paraphrase triage (2026-12-12)

Fast Engine emitted 21 pre-existing pair warnings on base `a26a9e3304e08feda4e4bf115a7cee6c564343d0`. Manual stem/key review found 17 material-overlap pairs, representing 16 potentially redundant IDs (one three-item cluster), and four distinct objectives. This is limited to the emitted warning set, not exhaustive semantic deduplication. Retain existing active IDs pending a progress-safe canonicalization; the current manifest total is a distinct-stem count, not distinct learning objectives.

| Candidate ID | Existing counterpart |
|---|---|
| draft-0108 | draft-0080 |
| anat-head-neck-pdf-097 | anat-neuro-pdf-050 |
| anat-abdomen-pdf-044 | draft-0069 |
| anat-revision-cranial-nerves-20261209-98 | anat-neuro-pdf-002 |
| owner-pack-anat-pdf-01-153 | anat-neuro-pdf-050 (also anat-head-neck-pdf-097) |
| owner-pack-anat-pdf-01-161 | anat-neuro-pdf-095 |
| owner-pack-anat-pdf-03-090 | anat-revision-embryology-20261209-83 |
| owner-pack-anat-pdf-04-028 | anat-upper-pdf-028 |
| owner-pack-anat-pdf-04-029 | anat-upper-pdf-029 |
| owner-pack-anat-pdf-04-030 | anat-upper-pdf-030 |
| owner-pack-anat-pdf-05-004 | anat-cubital-pdf-004 |
| owner-pack-anat-pdf-05-016 | anat-cubital-pdf-016 |
| owner-pack-anat-pdf-05-090 | anat-upper-pdf-090 |
| owner-pack-anat-pdf-06-070 | anat-upper-pdf-040 |
| owner-pack-anat-pdf-06-098 | anat-cuff-pdf-042 |
| owner-pack-anat-pdf-19-047 | anat-revision-embryology-20261209-33 |

Distinct objectives despite shared answers: anat-shoulder-pdf-011 vs -007 (infraspinatus vs supraspinatus); anat-oian-20261209-044 vs -024 (extensor vs flexor pollicis longus); owner-pack-anat-pdf-06-003 vs anat-shoulder-pdf-015 (deltoid vs teres minor); owner-pack-anat-pdf-06-043 vs -039 (rhomboid major vs minor). No records deleted or altered by this overlap triage.

- `PROJECT-ORIGINAL-DRAFT-PRECLINICAL-MYCOLOGY-20261211-021-SCREENED` — seven original Mycology questions independently screened from previously unregistered `question-bank/batches/draft-preclinical-mycology-20261211-021.json` (SHA-256 32674cbe979599d6304e1f50d7893fd1784111bced2e9506a0d34f2293d1fb6d). Accepted IDs -1 through -7; -8 withheld as overlapping myco-20261212-042-4. Stable IDs and keys retained, two precision edits documented; original file preserved. Practice-only; qualified medical review pending.

## Legacy expansion 009 recovery (2026-12-12)

- Preserved original batch `question-bank/batches/draft-multisubject-expansion-009.json` (SHA-256 `b45dc362d877a6c5371206ea41c988ff8112a7de5153af2f47e2018ed0f87c5a`). Separate AI specialists repaired malformed distractor arrays and question type fields and screened source references and overlap. 24 recovered items in subject shards; 15 screened but withheld; 0 not yet screened in this round. Stable IDs, correct answer positions and original rights/pending medical review preserved. No new questions authored, no clinician approval.
- Withheld `draft-0129`: Material paraphrase of draft-0098 (point prevalence at a specified time), also tested in draft-0079. Different disease example does not substantively distinguish the tested decision.
- Withheld `draft-0138`: Key hepatitis B is classically freeze-sensitive, but distractors specify reconstituted measles and yellow fever vaccines, not unopened lyophilised formulations. Source verifies freeze stability of measles/MR as supplied and hepatitis B freeze sensitivity but does not establish that these reconstituted products can be frozen. Do not imply they can; potentially ambiguous under product-specific storage requirements. Withhold rather than rewrite owner stem/options. WHO India handbook table 4.5: https://cdn.who.int/media/docs/default-source/searo/india/publications/immunization-handbook-107-198-part2.pdf#page=15
- Withheld `draft-0140`: Conservative material overlap with embedded ID 1 and phys-owner100-20261209-0155, which already test dorsal-column/medial lemniscus sensory modalities and decussation.
- Withheld `draft-0142`: Material duplicate: phys-owner100-20261209-0158 and anat-neuro-pdf-049 both test the dominant inferior frontal language area and nonfluent Broca aphasia.
- Withheld `draft-0143`: Conservative material overlap with phys-cv-pdf-036: immediate rise in end-systolic volume at fixed preload/contractility implies lower stroke volume.
- Withheld `draft-0144`: Material duplicate of phys-cv-pdf-006, which tests SA node as normal initiator of heartbeat.
- Withheld `draft-0145`: Material overlap with phys-owner100-20261209-0151: unloaded baroreceptors cause increased sympathetic tachycardia/vascular tone. Also the original second rationale addresses increased baroreceptor firing rather than increased vagal activity, and is misaligned with option C.
- Withheld `draft-0149`: Material duplicate of embedded draft-0024 (atropine for symptomatic bradycardia through competitive muscarinic blockade) and phys-cv-pdf-010.
- Withheld `draft-0151`: Material overlap inverse formulation of embedded ID 5 (tamsulosin alpha-1 blockade in BPH), although alpha-1A selectivity offers minor additional specificity.
- Withheld `draft-0152`: Material duplicate of embedded ID 61, rest15a-20261212-22 (IgG placental transport) and owner177-047 (IgG predominance in serum).
- Withheld `draft-0155`: Material concept duplicate: embedded 66 (Rinne) and owner177-073 (Weber) plus draft-0009 and anat-revision-cranial-nerves-20261209-78/-79. Unilateral condition also under-specified in stem.
- Withheld `draft-0158`: Material duplicate of draft-0029 and rest15b-20261212-18, same syndrome, symptom cluster and diagnosis.
- Withheld `draft-0160`: Material duplicate of draft-0048 (arcuate scotoma in glaucomatous optic neuropathy; early vs advanced wording does not require new reasoning).
- Withheld `draft-0165`: Material duplicate of embedded 72, ABCDE primary survey; modern trauma protocols may prioritize catastrophic bleeding before airway.
- Withheld `draft-0166`: Material duplicate of embedded 32 (unstable trauma, positive FAST intraperitoneal fluid, immediate laparotomy).

## Original drafts recovered from stale open PRs (2026-12-12)

- pr19: original source `question-bank/batches/draft-anatomy-upper-limb-owner-001.json` at commit `910d31ca752f0b8b81fee1f32a788bb2cac352e3`, blob `6ab403c999afedb1161331d66da99e3ec8a8cd7e`, SHA-256 `5624c65e2e6b28fd02d9792516206ab789a468cbfa050d3d62456ac45bca7435`. Independent AI evidence/overlap specialist screened 20 records, accepted 2 (an-ul-owner-001-013, an-ul-owner-001-015), withheld 18. Original source and stable IDs retained; no merge of stale manifest, no clinician approval.
  - Withheld `an-ul-owner-001-001`: Material semantic overlap with owner-pack-anat-pdf-07-007.
  - Withheld `an-ul-owner-001-002`: Material semantic overlap with anat-upper-pdf-013.
  - Withheld `an-ul-owner-001-003`: Material semantic overlap with anat-cuff-pdf-034.
  - Withheld `an-ul-owner-001-004`: Material semantic overlap with owner-pack-anat-pdf-06-096.
  - Withheld `an-ul-owner-001-005`: Exact overlap with owner-pack-anat-pdf-06-072.
  - Withheld `an-ul-owner-001-006`: Material semantic overlap with owner-pack-anat-pdf-06-075 and owner-pack-anat-pdf-07-036.
  - Withheld `an-ul-owner-001-007`: Material semantic overlap with owner-pack-anat-pdf-06-063.
  - Withheld `an-ul-owner-001-008`: Material semantic overlap with owner-pack-anat-pdf-06-086.
  - Withheld `an-ul-owner-001-009`: Material semantic overlap with anat-upper-pdf-040.
  - Withheld `an-ul-owner-001-010`: Material semantic overlap with anat-upper-pdf-017.
  - Withheld `an-ul-owner-001-011`: Material semantic overlap with anat-upper-pdf-020.
  - Withheld `an-ul-owner-001-012`: Material semantic overlap with anat-upper-pdf-056.
  - Withheld `an-ul-owner-001-014`: Material semantic overlap with anat-upper-pdf-057.
  - Withheld `an-ul-owner-001-016`: Exact overlap with anat-upper-pdf-072.
  - Withheld `an-ul-owner-001-017`: Material semantic overlap with anat-upper-pdf-019.
  - Withheld `an-ul-owner-001-018`: Material semantic overlap with anat-upper-pdf-098.
  - Withheld `an-ul-owner-001-019`: Original stem reverses displacement direction: conoid primary stabilizer to superior clavicular displacement, AC joint capsular ligament to inferior displacement in biomechanical study. Withhold as inaccurate/ambiguous rather than import this wording. https://pubmed.ncbi.nlm.nih.gov/33010434/
  - Withheld `an-ul-owner-001-020`: Material semantic overlap with owner-pack-anat-pdf-07-085.
- pr3-1: original source `question-bank/batches/draft-batch-001.json` at commit `631f8e0ba4a6f1664ede7c3087cdbd06db109428`, blob `27a9da315c1bf717627b4138ac6f2a88076cb9d0`, SHA-256 `20cc4ae94e8761a5ec4d633d431950009a6bc1f621b932bdbb6c2e6516ac7dce`. Independent AI evidence/overlap specialist screened 19 records, accepted 6 (b001-002, b001-004, b001-011, b001-012, b001-013, b001-018), withheld 13. Original source and stable IDs retained; no merge of stale manifest, no clinician approval.
  - Withheld `b001-001`: Material duplication of anat-upper-pdf-010 and owner-pack-anat-pdf-07-014: supraspinatus initiates classic first 15 degrees of shoulder abduction.
  - Withheld `b001-003`: Material paraphrase of owner177-020: competitive enzyme inhibition increases apparent Km without changing Vmax.
  - Withheld `b001-005`: Reciprocal formulation of owner177-042: ciprofloxacin inhibits DNA replication through topoisomerase inhibition; same fluoroquinolone mechanism.
  - Withheld `b001-006`: Material duplicate of rest15a-20261212-23 and draft-0044: catalase/coagulase-positive clustered gram-positive cocci identify S. aureus.
  - Withheld `b001-007`: Material duplicate of embedded ID 26: formic acid contributes to methanol-induced optic toxicity.
  - Withheld `b001-008`: Material duplicate of psm-health-infect-pdf-37: lowering numerical diagnostic cutoff generally raises sensitivity and lowers specificity.
  - Withheld `b001-009`: Material overlap with draft-0047 (same clinical diagnosis of otosclerosis with conductive hearing loss and normal tympanic membrane; existing question has stronger discriminatory audiometry clue). Negative Rinne alone is nonspecific for otosclerosis, embedded 66.
  - Withheld `b001-010`: Material duplicate of draft-0029 and rest15b-20261212-18: acute angle closure diagnosed by pain, halos and mid-dilated pupil.
  - Withheld `b001-014`: Material duplicate of embedded ID 34, draft-0033 and rest15c-20261212-16: premature neonate respiratory distress with characteristic radiograph is surfactant deficiency.
  - Withheld `b001-015`: Exact stem match with embedded ID 15; also material duplicate of embedded ID 78.
  - Withheld `b001-016`: Material duplicate of owner177-144, draft-0054 and rest15d-20261212-4: flaccid bullae and oral erosions with suprabasal acantholysis identify pemphigus vulgaris.
  - Withheld `b001-017`: Material duplicate of draft-0017 and owner177-152: mania with elevated mood, reduced sleep, severe impairment/hospitalization.
  - Withheld `b001-019`: Material duplicate of draft-0038 and owner177-172: biconvex lentiform extra-axial bleed is epidural hematoma.
- pr3-2: original source `question-bank/batches/draft-batch-002.json` at commit `631f8e0ba4a6f1664ede7c3087cdbd06db109428`, blob `1004fabc24bd3d1d7af1b73e2afc8e60e93395b7`, SHA-256 `aebc5e21af967319a3fd1eea6a2079346e36d4237ea977063ca2b7bb21ee2195`. Independent AI evidence/overlap specialist screened 19 records, accepted 9 (b002-002, b002-006, b002-008, b002-009, b002-010, b002-011, b002-012, b002-013, b002-019), withheld 10. Original source and stable IDs retained; no merge of stale manifest, no clinician approval.
  - Withheld `b002-001`: Same concept and answer as anat-revision-cranial-nerves-20261209-39 and multiple owner-pack records; inverse of anat-neuro-pdf-030.
  - Withheld `b002-003`: Semantic duplicate rest15a-20261212-5 (RNA primer synthesis by primase).
  - Withheld `b002-004`: Conservative material overlap with owner177-098: same low-ferritin diagnostic interpretation of iron deficiency, though stem adds smear morphology.
  - Withheld `b002-005`: Semantic duplicate of embedded ID 44 and rest15a-20261212-17, ACE inhibitor cough/bradykinin.
  - Withheld `b002-007`: Stem already calls it a patterned bruise; keyed broad option patterned abrasion or contusion does not precisely identify bruise as contusion. Tautological wording and ambiguity; no rewrite in current role.
  - Withheld `b002-014`: Semantic duplicate owner177-125 and rest15c-20261212-18 (measles diagnosis from fever, three Cs and Koplik spots).
  - Withheld `b002-015`: Semantic duplicate owner-pack-anat-pdf-03-017, anat-lower-limb-pdf-046 and owner177-140 (common fibular nerve lesion at fibular neck).
  - Withheld `b002-016`: Semantic duplicate rest15d-20261212-6 (hypopigmented sensory loss patch and thickened nerve).
  - Withheld `b002-017`: Semantic duplicate embedded ID 49 and draft-0036 (panic disorder from recurrent unexpected attacks and persistent concern).
  - Withheld `b002-018`: Semantic duplicate owner177-160 (pulse oximetry noninvasive arterial oxygen saturation).

## Targeted recovery of three previously withheld original drafts (2026-12-12)

Supersedes the earlier hold decisions only for the following three IDs. Original sources unchanged; answer indices retained. Independent AI reference screening examined 3,096 registered/embedded/staging rows for overlap. Practice only; no qualified medical approval or new authorship.
- `draft-0138`: `question-bank/batches/draft-multisubject-expansion-009.json` at `3ba5180ff0d7e809aee5c0cd6b0982bd5267ffd2`; blob `12732dfce1b04cde5cf0f517738b361ab49bece1`; SHA-256 `b45dc362d877a6c5371206ea41c988ff8112a7de5153af2f47e2018ed0f87c5a`. Original key and learning objective retained; replace ambiguous post-reconstitution distractors with freeze-dried formulations before reconstitution, scope stem to vaccine not diluent, and repair malformed distractor array/question_type. WHO Table A1.1 at cited URL explicitly includes hepatitis B in damaged-by-freezing group and OPV, measles and yellow fever in not-damaged-by-freezing group; the preceding text prohibits freezing diluents. Closest current questions draft-0137 (VVM measures heat accumulation and not freezing), draft-0139 (cold-chain purpose), b002-008 (live attenuated vaccine classification) test distinct learning objectives. Source SHA-256 matches recorded source-register entry. No assertion about post-reconstitution freeze stability.
- `an-ul-owner-001-019`: `question-bank/batches/draft-anatomy-upper-limb-owner-001.json` at `910d31ca752f0b8b81fee1f32a788bb2cac352e3`; blob `6ab403c999afedb1161331d66da99e3ec8a8cd7e`; SHA-256 `5624c65e2e6b28fd02d9792516206ab789a468cbfa050d3d62456ac45bca7435`. Original key index and options unchanged. Correct direction from inferior to superior and clarify at acromioclavicular joint. Lee et al. identify conoid as primary superior-displacement restraint and AC capsular ligament as primary inferior-displacement restraint; shoulder anatomy review separately confirms coracoclavicular complex controls vertical stability, with main role preventing upward clavicle dislocation; also supports all other options. Closest comparators owner-pack-anat-pdf-03-057 asks fracture-site susceptibility (CC ligament only rationale), anat-cuff-pdf-020 asks coracoacromial ligament bony endpoints, and anat-cuff-pdf-021 asks coracoacromial arch composition; no matching key/objective. Source hashes match previous PR19 intake.
- `b002-007`: `question-bank/batches/draft-batch-002.json` at `631f8e0ba4a6f1664ede7c3087cdbd06db109428`; blob `1004fabc24bd3d1d7af1b73e2afc8e60e93395b7`; SHA-256 `aebc5e21af967319a3fd1eea6a2079346e36d4237ea977063ca2b7bb21ee2195`. Same original morphologic recognition objective, but remove tautological adjective “patterned” in stem, specify intact skin and narrow imprecise keyed option “Patterned abrasion or contusion” to “Patterned contusion”, preserving answer position and meaning for this bruise. Source review supports positive and negative object imprints and emphasizes pattern alone does not prove manner; original explanation overgeneralization bounded. Canonical topic mapping from Injuries to Injuries and wound interpretation. Closest registered comparator rest15b-20261212-3 concerns force direction from graze abrasion; rest15b-20261212-2 concerns laceration tissue bridging; no matching objective. Source hashes match previous PR3 intake.

## Anatomy factual clarification (2026-12-13 IST)

- `owner-pack-anat-pdf-03-007`: source batch `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json` at `6ed3719034629936442434e6d5cbea3b2036b473`, blob `d820c82ee09e0ff0a7cc27fbcc5a9b864edffc49`, SHA-256 `ca035fdb8e14f84be4e54c8867d60fa85ca33d70d81347d70d6bfe8844ad619d`. Targeted reference check after independent classifier flagged conflation of the sixth aortic arch with the definitive aortic arch. The left fourth arch contributes to the definitive arch; the dorsal left sixth forms the ductus arteriosus. The left recurrent laryngeal nerve loops beneath the aortic arch next to the ligamentum arteriosum. Clarify the stem's postnatal scope, answer wording and explanation; retain the original key index, stable ID, provenance, three distractors and practice-only owner authorization. Reference: Rosen and Bordoni, *Embryology, Aortic Arch*, StatPearls, updated March 6, 2023, https://www.ncbi.nlm.nih.gov/sites/books/NBK553173/ (Clinical Significance and Embryology sections). AI/reference check only, not clinician approval or rights clearance. No new question.

## Active practice paraphrase audit (2026-12-13 IST)

Base main `086982cdab35fec1b6bb8ebb975a2e071bae314d`. Three independent read-only overlap reviewers compared all 21 Fast Engine paraphrase warning pairs against options, keyed answers, explanations, exam/difficulty tags, current topic matches, and the 2,937-ID active loader inventory. This is a similarity disposition, not a medical approval. The following eight same-objective pairs have equivalent retained chapter availability and difficulty. Exclude the redundant ID from new practice selection only when the retained ID is loaded, keeping the original JSON rows and bank IDs available for saved bookmarks/mistakes/due reviews. Historical seen IDs are honored for the retained question in the same practice rotation key. No source rights, question status, answer, ID, or user data changed; no new questions.

| Duplicate ID | Retained ID | Shared learning objective |
|---|---|---|
| anat-neuro-pdf-002 | anat-revision-cranial-nerves-20261209-98 | Medial medullary syndrome from the characteristic crossed deficits; retained supports both exams |
| owner-pack-anat-pdf-03-090 | anat-revision-embryology-20261209-83 | Septum transversum contribution to central tendon of diaphragm |
| owner-pack-anat-pdf-04-028 | anat-upper-pdf-028 | Upper brachial plexus trunk root levels |
| owner-pack-anat-pdf-04-029 | anat-upper-pdf-029 | Middle brachial plexus trunk root level |
| owner-pack-anat-pdf-04-030 | anat-upper-pdf-030 | Lower brachial plexus trunk root levels |
| owner-pack-anat-pdf-05-004 | anat-cubital-pdf-004 | Superior boundary of cubital fossa |
| owner-pack-anat-pdf-05-016 | anat-cubital-pdf-016 | Radial nerve at lateral cubital fossa margin |
| owner-pack-anat-pdf-19-047 | anat-revision-embryology-20261209-33 | Umbilical vein carries most oxygenated placental blood to the fetus |

Source files at base (Git blobs and SHA-256, all retained unchanged):
- `draft-anatomy-neuroanatomy-pdf-021.json`: `4107ef02cc31adadb38db90fbd05dac5d505fcb9` / `c54f78b8f8cf76ad4ddc72ec51fdc48eca7d5fd40e27f542640839c6bee7d127`.
- `draft-anatomy-upper-limb-owner-pdf-20261209-a.json`: `8808df10690e2e0a15136132b3f98a2f2da634db` / `6f8127e8b46b7dc84c4a2cf52807dd649fcd227901305d03dd30545949655dc7`.
- `draft-owner-pdf-cubital-fossa-20261209-e.json`: `ae7e10f6586e5cba0194ca5e80a1f5c5b009a14e` / `5b2c0113ec31006a4fa19fd14e6a8ce28cfc1048bbd2f6d401e58ae421502a04`.
- `draft-owner-anatomy-revision-20261209.json`: `d81dd1bd757dab02b2720ddbb56af0e763af4f8d` / `4d9ac5fb2a877dec0f09631a695903b6e2045ea8829297e32a41334f47e9d212`.
- `draft-owner-anatomy-full-pack-distinct.json`: `d3fcc026cf2305d2ed3db55a5c5a1e40af90744a` / `4ff2c98d8aa1b76cb55ee9482c2739dcf67dce85260bee84e95dadcbf5e12427`.

Four false-positive warning pairs are retained as distinct learning objectives: `anat-shoulder-pdf-011` versus `anat-shoulder-pdf-007` (infraspinatus/supraspinatus); `anat-oian-20261209-044` versus `anat-oian-20261209-024` (extensor/flexor pollicis longus); `owner-pack-anat-pdf-06-003` versus `anat-shoulder-pdf-015` (deltoid/teres minor); `owner-pack-anat-pdf-06-043` versus `owner-pack-anat-pdf-06-039` (rhomboid major/minor).

Nine remaining warning pairs are genuine overlap but not suppressed in this scoped release because the existing chapter, exam, or difficulty filters differ: `draft-0108` versus `draft-0080` (screening/epidemiology); superior orbital fissure cluster `owner-pack-anat-pdf-01-153`, `anat-head-neck-pdf-097`, `anat-neuro-pdf-050` (three pairs); `owner-pack-anat-pdf-01-161` versus `anat-neuro-pdf-095` (cranial nerves/neuroanatomy); `anat-abdomen-pdf-044` versus `draft-0069` (difficulty); `owner-pack-anat-pdf-05-090` versus `anat-upper-pdf-090`; `owner-pack-anat-pdf-06-070` versus `anat-upper-pdf-040`; `owner-pack-anat-pdf-06-098` versus `anat-cuff-pdf-042`. These require filter-aware handling rather than removal. Validator still reports all 21 pairs because the original source rows remain intact. PDF export eligibility is unchanged in this practice-selection-only release.

## Filter-aware resolution of nine remaining paraphrase warnings (2026-12-13 IST)

Current base `efdaafb832a5675d2e537f4805102c6468d5ac24`. The previous eight same-filter masks and four distinct-learning-objective dispositions remain unchanged. A separate independent reviewer rechecked the nine remaining warning pairs against the unchanged source rows, keys, options, explanations, exam/difficulty tags and actual 2,929 active-ID inventory. All 15 entries in seven equivalence groups are genuine shared objectives, not false positives. None is removed or globally masked: choose the first eligible representative only after applying the learner's current topic, exam, difficulty and search filters. If a preferred row is missing or out of scope, use the alternate. This preserves all existing chapter and history access, and same-key seen history recognizes any member of the group. No record, key, source right, draft status or saved user history is changed. No clinician approval or new question claimed.

Ordered representatives (leftmost preferred only when included in the selection):
- `draft-0080`, `draft-0108`: sensitivity 90/100 (Epidemiology/Screening, Moderate/Easy).
- `anat-head-neck-pdf-097`, `anat-neuro-pdf-050`, `owner-pack-anat-pdf-01-153`: superior orbital fissure passage (Head and neck/Neuroanatomy/Cranial nerves).
- `anat-neuro-pdf-095`, `owner-pack-anat-pdf-01-161`: principal sensory trigeminal nucleus for discriminative touch (NEET PG Neuroanatomy versus both-exam Cranial nerves).
- `draft-0069`, `anat-abdomen-pdf-044`: inferior vena cava posterior to epiploic foramen (Easy/Moderate).
- `anat-upper-pdf-090`, `owner-pack-anat-pdf-05-090`: lateral radius (Upper limb/Cubital fossa).
- `anat-upper-pdf-040`, `owner-pack-anat-pdf-06-070`: pectoralis minor divides axillary artery (Upper limb/Shoulder muscles).
- `anat-cuff-pdf-042`, `owner-pack-anat-pdf-06-098`: lift-off test and subscapularis (Rotator cuff/Shoulder muscles).

Source batch snapshot at base (Git blob / SHA-256; all registered shards retained byte-for-byte):
- `draft-abdominal-anatomy-004.json`: `24115ead1c8a41865740db20b61d3dd29aed32cd` / `93ba57722507ed3f69b5c51df566890e1ca61359c28c795a8b3085266b38c31b`.
- `draft-community-epidemiology-005.json`: `7ecadaf63bc5b108c541fd132326c2c187c7669d` / `b5109a776fd88de1479f7be85281f3f4f83da895b694114b418dd25710cc3e18`.
- `draft-community-screening-007.json`: `2c1c823912c4b617c797e902eaf64f3403b1dab1` / `5b68ce7633b7e49144ffc1b67b170fc21fdf9cba6978f454559c7470b18a6415`.
- `draft-anatomy-neuroanatomy-pdf-021.json`: `4107ef02cc31adadb38db90fbd05dac5d505fcb9` / `c54f78b8f8cf76ad4ddc72ec51fdc48eca7d5fd40e27f542640839c6bee7d127`.
- `draft-anatomy-head-neck-pdf-024.json`: `21d500c94709a6fb4326475958ef668717c4607d` / `6fae87566fc3a5e6f5053ec94aa1b347dd0ccfabfe22a553e1bb1fa4d56ab075`.
- `draft-anatomy-abdomen-pdf-026.json`: `2d989b10b686505d7436964a0842f29607a23c87` / `ba9e809fce056b7b5f3c9db28de9fe2abdd7ccbfcbb349354e1591b401d0d0a6`.
- `draft-anatomy-upper-limb-owner-pdf-20261209-b.json`: `d922215596540e1171b320b5f4cebb0fde110d25` / `7a97478e87532a34923026538bd65aec7222f4fc460f15456cdec6117bc1e05e`.
- `draft-owner-pdf-upper-limb-20261209-d.json`: `f0afdfdbf9694485a63453eb19e0fe3d7e6f7d34` / `79c694282a81d9e9029690332c3013b6cb85fc0319aff656cb779faace63a9e6`.
- `draft-owner-pdf-rotator-cuff-20261209-e.json`: `cb272098d5b3ad36b63693e1bf7779039d868752` / `0d8fb8b26a9b57a83b3288613d3f0ff4e2dc682fd196e55b32dc1f338be53c16`.
- `draft-owner-anatomy-full-pack-distinct.json`: `d3fcc026cf2305d2ed3db55a5c5a1e40af90744a` / `4ff2c98d8aa1b76cb55ee9482c2739dcf67dce85260bee84e95dadcbf5e12427`.

All 21 original validator warning pairs now have documented dispositions (8 same-filter exclusions, 9 filter-aware pair dispositions spanning 7 groups, 4 distinct learning objectives). The validator still sees all original rows and therefore retains its warnings; this is not a claim of complete semantic deduplication of the entire bank. PDF export rights and selection are unchanged.

## Targeted explanation completion for five existing Anatomy items (2026-12-13 IST)

Base main `bd299eb17d01b544deec17de1caec0fbc81380e3`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `d3fcc026cf2305d2ed3db55a5c5a1e40af90744a`, SHA-256 `4ff2c98d8aa1b76cb55ee9482c2739dcf67dce85260bee84e95dadcbf5e12427`. Independently reference-screened five existing owner-authorized practice questions noted in the recent overlap audit. All answer keys supported under standard anatomy; no stem, option, key, ID, topic, difficulty, exam, authorization, rights or clinical-review status changed. Three missing correct-answer explanations and 15 missing incorrect-option explanations supplied in newly written prose. The two existing short rhomboid answer explanations are retained and expanded. The exact original page reference remains in each item, with medical reference URLs appended. No new questions, no clinician approval, no timed-mock eligibility.

- `owner-pack-anat-pdf-05-090` (page 227, key 3): radius lateral to ulna; scapula/clavicle are shoulder girdle. Reference: https://teachmeanatomy.info/upper-limb/bones/radius/ and https://openstax.org/books/anatomy-and-physiology/pages/8-1-the-pectoral-girdle.
- `owner-pack-anat-pdf-06-070` (page 242, key 2): pectoralis minor divides axillary artery; nearby muscles distinguished. Reference: https://www.ncbi.nlm.nih.gov/books/NBK482174/ and https://teachmeanatomy.info/upper-limb/muscles/pectoral-region/.
- `owner-pack-anat-pdf-06-098` (page 246, key 0): lift-off preferentially tests subscapularis; not a definitive diagnosis on its own. Reference: Pennock et al. 2011, https://pubmed.ncbi.nlm.nih.gov/21300808/ and https://www.ncbi.nlm.nih.gov/books/NBK538309/.
- `owner-pack-anat-pdf-06-039` (page 239, key 3): named nerve is dorsal scapular; direct C3–C4 branches are associated with levator scapulae, while variations of dorsal scapular root contribution do not change the named-nerve answer. Reference: https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://www.ncbi.nlm.nih.gov/books/NBK553120/, https://www.ncbi.nlm.nih.gov/books/NBK459343/?report=reader.
- `owner-pack-anat-pdf-06-043` (page 239, key 3): dorsal scapular nerve supplies rhomboid major; distractor nerves have other motor targets. Reference: https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://pmc.ncbi.nlm.nih.gov/articles/PMC7739249/, https://www.ncbi.nlm.nih.gov/sites/books/NBK537216/table/article-32133.table1/.

Owner distinct batch retains 335 rows. Records containing exact placeholder `Explanation not supplied in source.` in x or w decrease from 160 to 155. Other missing/short explanations are not counted as reviewed. All five remain eligible practice-only under existing owner authorization; no permission gate changed. PDF export rights remain unchanged.

## Fifteen existing Upper Limb explanation and distractor repairs (2026-12-13 IST)

Base main `11346acfd0812084ef89f6bdb9330ff0338a1c79`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `12752be911dcd429d972d40181bd708962cdc307`, SHA-256 `f384705ff87784d09a3c7b8e25fc7b6bd3af872f4eb9b6af205e1a4a33d1df0e`. Independent reference screening covered fifteen existing owner-authorized practice questions, all previously present in active loader inventory. Correct-answer indices and text, stems, IDs, topic/difficulty/exam tags, original source page references, rights and medical metadata remain unchanged. Added 11 previously missing correct explanations and 45 missing incorrect-option explanations; expanded four existing correct explanations without removing their original text. Five items needed incorrect-option edits, preserving the correct option and index:
- `owner-pack-anat-pdf-06-004` (key 1): replace overlapping internal-rotation and initial-abduction alternatives with scapular protraction and elbow flexion/supination. Deltoid has different actions by fibre group; preserve the keyed characteristic middle-fibre action.
- `owner-pack-anat-pdf-06-028` (key 2): replace retraction distractor, which is also a middle-trapezius action, with protraction.
- `owner-pack-anat-pdf-06-032` (key 2): replace alternative semantically identical to keyed latissimus action (same three motions reversed in order) with humeral flexion/external rotation.
- `owner-pack-anat-pdf-06-040` (key 0): replace also-correct retraction/downward rotation alternative with protraction/upward rotation; explain both authentic rhomboid actions.
- `owner-pack-anat-pdf-06-100` (key 0): remove stray "REVIEW / 100 QUESTIONS" PDF footer from Subclavius distractor only.

The remaining ten have original options retained: Cubital fossa `owner-pack-anat-pdf-05-008` (key 3), `05-009` (1), `05-010` (1), `05-012` (2), `05-029` (0); Rotator cuff `owner-pack-anat-pdf-07-062` (2), `07-063` (0), `07-083` (1), `07-084` (3), `07-085` (0). The short fossa-context stems are retained because their explicit topic is shown in practice; no diagnosis inferred from a single test. Reference URLs appended per item; sources include https://www.ncbi.nlm.nih.gov/books/NBK459250/?report=printable and https://pmc.ncbi.nlm.nih.gov/articles/PMC9205326/ (cubital floor, contents and usual partial aponeurosis protection, including variation); https://www.ncbi.nlm.nih.gov/books/NBK448120/, https://www.ncbi.nlm.nih.gov/books/NBK537148/?report=printable, https://teachmeanatomy.info/back/muscles/superficial/ and https://www.ncbi.nlm.nih.gov/books/NBK441844/?report=classic (muscle-specific actions, scapular motion and cuff stability); https://www.ncbi.nlm.nih.gov/books/NBK559151/ and https://www.ncbi.nlm.nih.gov/books/NBK459125/ (clinical nerve localisation and shoulder dislocation).

All 335 source rows retained, exact explanation-placeholder count decreases 155→140. No new questions, clinician approval, rights changes, mock promotion or application change. PDF export remains subject to existing rights gate. Original content is recoverable from above immutable base blob.

## Additional Cubital Fossa and Rotator Cuff rationale completion (2026-12-13 IST)

Base main `aa6102e27e166d6a2039ac63862c8402755409f9`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `cc1ed4ef109977c04a0a02df6c0166f63f1e079e`, SHA-256 `06f1c7295d1e06fdb2c45c599df0a6b397025c2b7b7453e9707def1e1013799b`. Two independent AI reference-screening specialists reviewed existing owner-authorized practice questions (15 Cubital Fossa and 10 Rotator Cuff). No new items; all 25 original stems, options, correct-answer positions, IDs, topic tags, source page references and rights/medical metadata preserved. Added 25 missing correct-answer explanations and 75 missing distractor explanations in original answer order. The usual inclusive description of cubital fossa includes the radial nerve at its lateral margin; item 05-021 explicitly acknowledges anatomical descriptions treating it as a border structure. No qualified medical approval inferred.

- `owner-pack-anat-pdf-05-001` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK459250/?report=printable, https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/.
- `owner-pack-anat-pdf-05-002` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/.
- `owner-pack-anat-pdf-05-003` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK459250/?report=printable, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/.
- `owner-pack-anat-pdf-05-005` (key 1): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/.
- `owner-pack-anat-pdf-05-006` (key 3): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://teachmeanatomy.info/upper-limb/muscles/upper-arm/.
- `owner-pack-anat-pdf-05-013` (key 3): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://teachmeanatomy.info/upper-limb/muscles/upper-arm/, https://www.ncbi.nlm.nih.gov/books/NBK580487/, https://www.ncbi.nlm.nih.gov/sites/books/NBK539761/.
- `owner-pack-anat-pdf-05-014` (key 0): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/books/NBK538494/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/.
- `owner-pack-anat-pdf-05-015` (key 3): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/.
- `owner-pack-anat-pdf-05-018` (key 1): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/.
- `owner-pack-anat-pdf-05-020` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/.
- `owner-pack-anat-pdf-05-021` (key 1): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/, https://www.ncbi.nlm.nih.gov/books/NBK459250/?report=printable.
- `owner-pack-anat-pdf-05-022` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/, https://www.ncbi.nlm.nih.gov/books/NBK554514/, https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/.
- `owner-pack-anat-pdf-05-023` (key 2): https://teachmeanatomy.info/upper-limb/areas/cubital-fossa/, https://teachmeanatomy.info/upper-limb/muscles/upper-arm/, https://pmc.ncbi.nlm.nih.gov/articles/PMC11562466/, https://www.ncbi.nlm.nih.gov/books/NBK538490/, https://www.ncbi.nlm.nih.gov/books/NBK536975/.
- `owner-pack-anat-pdf-05-024` (key 2): https://teachmeanatomy.info/upper-limb/muscles/upper-arm/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551630/.
- `owner-pack-anat-pdf-05-025` (key 1): https://teachmeanatomy.info/upper-limb/muscles/upper-arm/, https://www.ncbi.nlm.nih.gov/books/NBK459250/?report=printable, https://pubmed.ncbi.nlm.nih.gov/17545433/.
- `owner-pack-anat-pdf-07-065` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC8111677/, https://pubmed.ncbi.nlm.nih.gov/8504601/, https://www.ncbi.nlm.nih.gov/books/NBK538494/.
- `owner-pack-anat-pdf-07-068` (key 3): https://pmc.ncbi.nlm.nih.gov/articles/PMC10356675/, https://pmc.ncbi.nlm.nih.gov/articles/PMC6251069/, https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK580487/.
- `owner-pack-anat-pdf-07-072` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://pmc.ncbi.nlm.nih.gov/articles/PMC6251069/, https://www.ncbi.nlm.nih.gov/books/NBK580487/.
- `owner-pack-anat-pdf-07-073` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/.
- `owner-pack-anat-pdf-07-074` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK580487/, https://www.ncbi.nlm.nih.gov/books/NBK441844/.
- `owner-pack-anat-pdf-07-075` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK580487/, https://www.ncbi.nlm.nih.gov/books/NBK537324/?report=classic.
- `owner-pack-anat-pdf-07-078` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC8111677/, https://pmc.ncbi.nlm.nih.gov/articles/PMC5400211/.
- `owner-pack-anat-pdf-07-080` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK459125/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK537018/.
- `owner-pack-anat-pdf-07-081` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK441844/.
- `owner-pack-anat-pdf-07-082` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK441844/.

All 335 rows retained; exact placeholder-bearing records decrease 140→115. Practice-only status unchanged; no manifest, app, permissions, timed mock or export rights change.

## Further Upper Limb rationale and ambiguity repairs (2026-12-13 IST)

Base main `0cb3021846c5a9cfd94ddb4c600bf8ea41821d67`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `ce8e46955eb517dc0cf2444e010b9ced7a481ff4`, SHA-256 `56ed511ecb7c5b2a9f69102087ca46e172c042e561999e9695f8fba750588c7b`. Three independent AI reference-screening specialists reviewed 29 existing owner-authorized active practice records: 10 Shoulder Muscles, 8 Cubital Fossa, 11 Rotator Cuff. No new items; preserved all stems, correct-answer positions/text, IDs, topic tags, source page references, and rights/medical metadata. Added 23 missing correct-answer explanations, expanded 6 existing correct rationales with original text retained, and supplied 87 missing incorrect-option explanations in original option order. 05-034 explains common dual brachialis innervation; 05-041/042 acknowledge variable antecubital venous patterns. 06-044 replaces the also-valid elevation/downward-rotation distractor with scapular protraction during reaching. Reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC2684151/. No medical approval inferred.

- `owner-pack-anat-pdf-05-034` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/, https://pubmed.ncbi.nlm.nih.gov/11948956/, https://pubmed.ncbi.nlm.nih.gov/9711030/.
- `owner-pack-anat-pdf-05-036` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=reader, https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs, https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements.
- `owner-pack-anat-pdf-05-037` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=reader, https://www.ncbi.nlm.nih.gov/sites/books/NBK532948/, https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs.
- `owner-pack-anat-pdf-05-038` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK551630/, https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs.
- `owner-pack-anat-pdf-05-039` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK27370/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546676/?report=reader.
- `owner-pack-anat-pdf-05-040` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK27370/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546676/?report=reader.
- `owner-pack-anat-pdf-05-041` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK27370/, https://pmc.ncbi.nlm.nih.gov/articles/PMC13550921/, https://ncbi.nlm.nih.gov/books/NBK507841/.
- `owner-pack-anat-pdf-05-042` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC13550921/, https://pmc.ncbi.nlm.nih.gov/articles/PMC7046143/, https://www.ncbi.nlm.nih.gov/sites/books/NBK459343/, https://ncbi.nlm.nih.gov/books/NBK507841/.
- `owner-pack-anat-pdf-06-008` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK537202/, https://www.ncbi.nlm.nih.gov/sites/books/NBK513324/, https://www.ncbi.nlm.nih.gov/books/NBK482410/.
- `owner-pack-anat-pdf-06-018` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK513324/, https://www.ncbi.nlm.nih.gov/sites/books/NBK537216/table/article-32133.table1/?report=objectonly, https://www.ncbi.nlm.nih.gov/books/NBK482410/?report=printable.
- `owner-pack-anat-pdf-06-027` (key 3): https://ncbi.nlm.nih.gov/sites/books/NBK537216/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK534836/, https://www.ncbi.nlm.nih.gov/books/NBK536933/?report=printable.
- `owner-pack-anat-pdf-06-031` (key 0): https://ncbi.nlm.nih.gov/sites/books/NBK537216/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK534836/, https://www.ncbi.nlm.nih.gov/books/NBK536933/?report=printable.
- `owner-pack-anat-pdf-06-044` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK534856/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK537216/table/article-32133.table1/?report=objectonly, https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://www.ncbi.nlm.nih.gov/sites/books/NBK513324/, https://www.ncbi.nlm.nih.gov/books/NBK482410/?report=printable.
- `owner-pack-anat-pdf-06-047` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://www.ncbi.nlm.nih.gov/books/NBK534836/, https://www.ncbi.nlm.nih.gov/books/NBK536933/?report=printable.
- `owner-pack-anat-pdf-06-061` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/, https://www.ncbi.nlm.nih.gov/books/NBK482410/?report=printable, https://www.ncbi.nlm.nih.gov/books/NBK545241/?report=reader, https://ncbi.nlm.nih.gov/sites/books/NBK537216/?report=classic.
- `owner-pack-anat-pdf-06-062` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://www.ncbi.nlm.nih.gov/books/NBK531457/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534199/?report=printable, https://www.ncbi.nlm.nih.gov/sites/books/NBK513324/, https://www.ncbi.nlm.nih.gov/books/NBK541046/.
- `owner-pack-anat-pdf-06-063` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK538319/?report=classic, https://pubmed.ncbi.nlm.nih.gov/10613149/, https://www.ncbi.nlm.nih.gov/sites/books/NBK513324/, https://www.ncbi.nlm.nih.gov/books/NBK545241/?report=reader.
- `owner-pack-anat-pdf-06-064` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK551521/, https://pubmed.ncbi.nlm.nih.gov/11084139/, https://www.ncbi.nlm.nih.gov/books/NBK534836/, https://www.ncbi.nlm.nih.gov/books/NBK545241/?report=reader.
- `owner-pack-anat-pdf-07-057` (key 1): https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-tears/, https://medlineplus.gov/ency/article/000438.htm.
- `owner-pack-anat-pdf-07-058` (key 2): https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-tears/, https://medlineplus.gov/rotatorcuffinjuries.html.
- `owner-pack-anat-pdf-07-064` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/sites/books/NBK545260/, https://www.ncbi.nlm.nih.gov/sites/books/NBK470555/.
- `owner-pack-anat-pdf-07-089` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://pmc.ncbi.nlm.nih.gov/articles/PMC7455801/, https://www.ncbi.nlm.nih.gov/books/NBK544512/.
- `owner-pack-anat-pdf-07-091` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK544512/, https://www.ncbi.nlm.nih.gov/sites/books/NBK545260/.
- `owner-pack-anat-pdf-07-093` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK537324/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK482410/?report=printable.
- `owner-pack-anat-pdf-07-094` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK537056/, https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://www.ncbi.nlm.nih.gov/books/NBK441844/.
- `owner-pack-anat-pdf-07-095` (key 2): https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-tears/, https://medlineplus.gov/ency/article/000438.htm, https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2852502.
- `owner-pack-anat-pdf-07-096` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://pmc.ncbi.nlm.nih.gov/articles/PMC6943985/, https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2852502.
- `owner-pack-anat-pdf-07-098` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://www.ncbi.nlm.nih.gov/books/NBK544512/.
- `owner-pack-anat-pdf-07-099` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK538309/.

All 335 rows retained; exact placeholder-bearing records decrease 115→86. Two suppressed overlap rows (05-004/016) were not reprocessed. Practice-only status unchanged; no manifest, app, rights, timed mock, or export-rights change.

## Upper Limb review and context repairs (2026-12-13 IST)

Base main `beccde624fdf2dbe6a39bcbc2a5aaa86d18f3ceb`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `36b7de9655fc706f87cda0763171cef8cc748a27`, SHA-256 `3ec7d19374582c1aedabb8c3b8753c76e2288b4255e7388cef1e7b01e5df6bee`. Three independent AI reference-screening specialists reviewed 45 existing active owner-authorized practice records (12 Cubital Fossa, 15 Shoulder Muscles, 18 Rotator Cuff). Added 45 missing correct explanations, expanded 0 existing correct explanations preserving original prefixes, and supplied 135 distractor explanations in original option order. All IDs, answer keys/text, options, rights/medical metadata, topic tags and original source page references remain intact. The original full-pack sequence confirms 05-048 refers to the brachial artery (05-047) and 06-075 refers to the quadrangular space (06-074). Clarified these two contextless stems for randomized standalone practice; no new questions.

- `owner-pack-anat-pdf-05-043` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK554514/, https://www.ncbi.nlm.nih.gov/sites/books/NBK554420/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK534840/.
- `owner-pack-anat-pdf-05-045` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK350/, https://www.ncbi.nlm.nih.gov/sites/books/NBK459250/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK537145/.
- `owner-pack-anat-pdf-05-047` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK537145/, https://www.ncbi.nlm.nih.gov/books/NBK27339/, https://pubmed.ncbi.nlm.nih.gov/36800724/.
- `owner-pack-anat-pdf-05-048` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK537145/, https://www.ncbi.nlm.nih.gov/books/NBK482174/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://pubmed.ncbi.nlm.nih.gov/36800724/.
- `owner-pack-anat-pdf-05-049` (key 2): https://pubmed.ncbi.nlm.nih.gov/36800724/, https://www.ncbi.nlm.nih.gov/sites/books/NBK459250/?report=reader, https://pubmed.ncbi.nlm.nih.gov/24043001/.
- `owner-pack-anat-pdf-05-057` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK554514/, https://www.ncbi.nlm.nih.gov/books/NBK534840/, https://www.ncbi.nlm.nih.gov/sites/books/NBK532942/.
- `owner-pack-anat-pdf-05-059` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK534840/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534805/, https://www.ncbi.nlm.nih.gov/sites/books/NBK532942/.
- `owner-pack-anat-pdf-05-062` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://www.ncbi.nlm.nih.gov/sites/books/NBK554514/.
- `owner-pack-anat-pdf-05-066` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK538490/, https://www.ncbi.nlm.nih.gov/sites/books/NBK532280/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK534772/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534805/.
- `owner-pack-anat-pdf-05-072` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK513235/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC10646517/, https://www.ncbi.nlm.nih.gov/books/NBK534772/, https://www.ncbi.nlm.nih.gov/sites/books/NBK532948/.
- `owner-pack-anat-pdf-05-074` (key 3): https://pmc.ncbi.nlm.nih.gov/articles/PMC8167284/, https://www.ncbi.nlm.nih.gov/sites/books/NBK513235/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK536996/, https://www.ncbi.nlm.nih.gov/sites/books/NBK482410/.
- `owner-pack-anat-pdf-05-075` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK551630/?report=printable, https://pmc.ncbi.nlm.nih.gov/articles/PMC10646517/, https://www.ncbi.nlm.nih.gov/sites/books/NBK532948/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/.
- `owner-pack-anat-pdf-06-065` (key 0): https://ncbi.nlm.nih.gov/sites/books/NBK537216/, https://pmc.ncbi.nlm.nih.gov/articles/PMC12611513/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.
- `owner-pack-anat-pdf-06-066` (key 2): https://pmc.ncbi.nlm.nih.gov/articles/PMC11909697/, https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://ncbi.nlm.nih.gov/sites/books/NBK537216/.
- `owner-pack-anat-pdf-06-067` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC11909697/, https://www.ncbi.nlm.nih.gov/books/NBK547723/, https://www.ncbi.nlm.nih.gov/sites/books/NBK537216/table/article-32133.table1/?report=objectonly.
- `owner-pack-anat-pdf-06-068` (key 3): https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://www.ncbi.nlm.nih.gov/books/NBK559188/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK537056/.
- `owner-pack-anat-pdf-06-069` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://www.ncbi.nlm.nih.gov/books/NBK547723/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.
- `owner-pack-anat-pdf-06-071` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://ncbi.nlm.nih.gov/sites/books/NBK537216/.
- `owner-pack-anat-pdf-06-072` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.
- `owner-pack-anat-pdf-06-073` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://anatomy.med.utah.edu/diganat/PT/2014_lecture/L18_shldr_axilla_arm_1.pdf#page=17.
- `owner-pack-anat-pdf-06-074` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC12611513/, https://www.ncbi.nlm.nih.gov/books/NBK507841/?report=classic.
- `owner-pack-anat-pdf-06-075` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://www.ncbi.nlm.nih.gov/books/NBK27339/, https://gross.tun.touro.edu/2012%20Dissectors%20in%20MS%20Word/Dissectors%20PDF/2011Dissection1SuperficialBackScapularArea.pdf#page=12.
- `owner-pack-anat-pdf-06-076` (key 3): https://pmc.ncbi.nlm.nih.gov/articles/PMC10175532/, https://gross.tun.touro.edu/2012%20Dissectors%20in%20MS%20Word/Dissectors%20PDF/2011Dissection1SuperficialBackScapularArea.pdf#page=12, https://www.orthobullets.com/anatomy/10128/quadrangular-space-triangular-space-triangular-interval.
- `owner-pack-anat-pdf-06-077` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK27339/, https://www.ncbi.nlm.nih.gov/sites/books/NBK537324/?report=reader, https://gross.tun.touro.edu/2012%20Dissectors%20in%20MS%20Word/Dissectors%20PDF/2011Dissection1SuperficialBackScapularArea.pdf#page=12.
- `owner-pack-anat-pdf-06-078` (key 0): https://anatomy.med.utah.edu/diganat/PT/2014_lecture/L18_shldr_axilla_arm_1.pdf#page=17, https://www.orthobullets.com/anatomy/10128/quadrangular-space-triangular-space-triangular-interval, https://www.ncbi.nlm.nih.gov/books/NBK507841/?report=classic.
- `owner-pack-anat-pdf-06-079` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK537056/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC9930846/, https://ncbi.nlm.nih.gov/sites/books/NBK537216/.
- `owner-pack-anat-pdf-06-080` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK27370/, https://pmc.ncbi.nlm.nih.gov/articles/PMC7358441/, https://www.ncbi.nlm.nih.gov/books/NBK551674/, https://www.ncbi.nlm.nih.gov/books/NBK546676/?report=classic.
- `owner-pack-anat-pdf-07-002` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK580487/.
- `owner-pack-anat-pdf-07-003` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK536933/?report=classic.
- `owner-pack-anat-pdf-07-004` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK538309/.
- `owner-pack-anat-pdf-07-005` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK536933/?report=classic.
- `owner-pack-anat-pdf-07-006` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK538309/.
- `owner-pack-anat-pdf-07-007` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK537148/?report=reader, https://pmc.ncbi.nlm.nih.gov/articles/PMC8326747/.
- `owner-pack-anat-pdf-07-008` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://pmc.ncbi.nlm.nih.gov/articles/PMC8326747/.
- `owner-pack-anat-pdf-07-009` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://www.ncbi.nlm.nih.gov/books/NBK624287/.
- `owner-pack-anat-pdf-07-010` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://pmc.ncbi.nlm.nih.gov/articles/PMC8326747/.
- `owner-pack-anat-pdf-07-012` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK441844/, https://www.ncbi.nlm.nih.gov/books/NBK580487/.
- `owner-pack-anat-pdf-07-014` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK537148/?report=reader, https://pubmed.ncbi.nlm.nih.gov/23265661/.
- `owner-pack-anat-pdf-07-023` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://pmc.ncbi.nlm.nih.gov/articles/PMC3863500/.
- `owner-pack-anat-pdf-07-024` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/?report=reader.
- `owner-pack-anat-pdf-07-025` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://www.ncbi.nlm.nih.gov/books/NBK538136/.
- `owner-pack-anat-pdf-07-026` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://www.ncbi.nlm.nih.gov/books/NBK538136/.
- `owner-pack-anat-pdf-07-030` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK531473/.
- `owner-pack-anat-pdf-07-036` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK537324/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK538283/, https://www.ncbi.nlm.nih.gov/books/NBK534840/, https://www.ncbi.nlm.nih.gov/books/NBK545249/?report=printable, https://pmc.ncbi.nlm.nih.gov/articles/PMC3863500/.
- `owner-pack-anat-pdf-07-037` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK531473/, https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/?report=reader, https://www.ncbi.nlm.nih.gov/sites/books/NBK518994/.

All 335 rows retained; exact placeholder-bearing records decrease 86→41. No mock promotion, rights or manifest/app change. Separate outstanding duplicate/context audit: 04-022 is an incomplete stem referring to the cubital fossa per original 04-021; existing anat-upper-pdf-022 has identical key/options with a complete stem and explanations. Also overlaps 05-006. Do not rewrite it as a duplicate or delete the original; needs a reviewed history-preserving disposition. No change to 04-022 in this batch.

## Final scoped Upper Limb placeholder repair (2026-12-13 IST)

Base main `cd8a9e0aed921847519ab22d1581e2a96f7710d8`; source `question-bank/batches/draft-owner-anatomy-full-pack-distinct.json`, original blob `b7c8c9128ca91f91332dced0c8f002d37e5ded6d`, SHA-256 `996c5080d76b40c2849b61b014d79cf7dfe77031f7f6f8d5a62f3601bda6e79d`. Five independent AI reference-screening specialists reviewed 40 existing owner-authorized practice records, including 35 normally active and five retained for history/fallback (same-filter dedup). Added 39 missing correct-answer explanations, expanded 1 prior correct rationales preserving their original text, and supplied 120 distractor explanations in original option order. All IDs, correct-answer indices/text, rights/medical metadata, topic tags and original page references are unchanged. 06-087 replaces the long-thoracic distractor (also at risk in flap surgery) with dorsal scapular; source https://www.ncbi.nlm.nih.gov/sites/books/NBK564377/?report=reader. 05-100 removes stray PDF footer only. 04-077 clarifies the paired spinal roots rather than singular root. No medical approval inferred.

- `owner-pack-anat-pdf-04-001` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/?report=reader, https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/.
- `owner-pack-anat-pdf-04-028` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK531473/?report=printable, https://www.ncbi.nlm.nih.gov/books/NBK554335/.
- `owner-pack-anat-pdf-04-029` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK526056/, https://pmc.ncbi.nlm.nih.gov/articles/PMC10613850/.
- `owner-pack-anat-pdf-04-030` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK531473/?report=printable, https://www.ncbi.nlm.nih.gov/books/NBK554335/, https://www.ncbi.nlm.nih.gov/books/NBK532942/.
- `owner-pack-anat-pdf-04-077` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK551629/, https://www.merckmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes.
- `owner-pack-anat-pdf-04-088` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK539895/, https://pmc.ncbi.nlm.nih.gov/articles/PMC10342334/, https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/?report=reader.
- `owner-pack-anat-pdf-05-004` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://www.ncbi.nlm.nih.gov/sites/books/NBK545260/.
- `owner-pack-anat-pdf-05-016` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/, https://www.ncbi.nlm.nih.gov/books/NBK555929/, https://www.ncbi.nlm.nih.gov/books/NBK535396/.
- `owner-pack-anat-pdf-05-076` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK562238/, https://www.ncbi.nlm.nih.gov/sites/books/NBK507915/table/article-30534.table2/.
- `owner-pack-anat-pdf-05-077` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK562238/, https://www.ncbi.nlm.nih.gov/sites/books/NBK507915/table/article-30534.table2/.
- `owner-pack-anat-pdf-05-081` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://pmc.ncbi.nlm.nih.gov/articles/PMC9622221/.
- `owner-pack-anat-pdf-05-082` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK551614/.
- `owner-pack-anat-pdf-05-083` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK534199/, https://pubmed.ncbi.nlm.nih.gov/20941711/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/?report=classic.
- `owner-pack-anat-pdf-05-085` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/books/NBK138665/, https://pubmed.ncbi.nlm.nih.gov/20941711/.
- `owner-pack-anat-pdf-05-086` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=classic.
- `owner-pack-anat-pdf-05-087` (key 1): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK551614/.
- `owner-pack-anat-pdf-05-088` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK536975/?report=reader.
- `owner-pack-anat-pdf-05-095` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK541046/, https://www.ncbi.nlm.nih.gov/books/NBK537304/, https://www.ncbi.nlm.nih.gov/sites/books/NBK547735/?report=classic.
- `owner-pack-anat-pdf-05-097` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK551614/, https://www.ncbi.nlm.nih.gov/books/NBK538494/, https://pubmed.ncbi.nlm.nih.gov/22971623/.
- `owner-pack-anat-pdf-05-098` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK551614/, https://www.ncbi.nlm.nih.gov/books/NBK538494/.
- `owner-pack-anat-pdf-05-099` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK542175/, https://pubmed.ncbi.nlm.nih.gov/19032757/, https://pmc.ncbi.nlm.nih.gov/articles/PMC9622221/.
- `owner-pack-anat-pdf-05-100` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK459250/, https://www.ncbi.nlm.nih.gov/sites/books/NBK551674/?report=classic, https://www.ncbi.nlm.nih.gov/books/NBK138665/.
- `owner-pack-anat-pdf-06-081` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://www.ncbi.nlm.nih.gov/books/NBK546633/?report=classic.
- `owner-pack-anat-pdf-06-082` (key 2): https://www.ncbi.nlm.nih.gov/books/NBK538309/, https://www.ncbi.nlm.nih.gov/books/NBK546633/?report=classic.
- `owner-pack-anat-pdf-06-083` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK538319/?report=classic, https://www.ncbi.nlm.nih.gov/sites/books/NBK518994/, https://pmc.ncbi.nlm.nih.gov/articles/PMC9350558/.
- `owner-pack-anat-pdf-06-084` (key 3): https://pmc.ncbi.nlm.nih.gov/articles/PMC9350558/, https://www.ncbi.nlm.nih.gov/books/NBK538319/?report=printable, https://www.ncbi.nlm.nih.gov/sites/books/NBK537216/table/article-32133.table1/?report=objectonly.
- `owner-pack-anat-pdf-06-085` (key 0): https://www.ncbi.nlm.nih.gov/books/NBK448120/?report=printable, https://www.ncbi.nlm.nih.gov/books/NBK537216/table/article-32133.table1/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534836/?report=reader, https://ncbi.nlm.nih.gov/sites/books/NBK532942/?report=classic.
- `owner-pack-anat-pdf-06-086` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC10870804/, https://www.ncbi.nlm.nih.gov/books/NBK541046/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.
- `owner-pack-anat-pdf-06-087` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK564377/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK448120/?report=printable, https://www.ncbi.nlm.nih.gov/sites/books/NBK459343/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.
- `owner-pack-anat-pdf-06-088` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534836/?report=reader, https://www.ncbi.nlm.nih.gov/books/NBK538319/?report=printable.
- `owner-pack-anat-pdf-06-089` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://www.ncbi.nlm.nih.gov/sites/books/NBK534836/?report=reader, https://www.ncbi.nlm.nih.gov/sites/books/NBK556059/, https://www.ncbi.nlm.nih.gov/books/NBK538319/?report=printable.
- `owner-pack-anat-pdf-06-090` (key 3): https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://pubmed.ncbi.nlm.nih.gov/2712327/.
- `owner-pack-anat-pdf-06-091` (key 3): https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://pmc.ncbi.nlm.nih.gov/articles/PMC4525497/.
- `owner-pack-anat-pdf-06-092` (key 0): https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://pubmed.ncbi.nlm.nih.gov/2712327/.
- `owner-pack-anat-pdf-06-093` (key 1): https://pmc.ncbi.nlm.nih.gov/articles/PMC4525497/.
- `owner-pack-anat-pdf-06-094` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK559151/, https://www.ncbi.nlm.nih.gov/books/NBK535396/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://www.ncbi.nlm.nih.gov/books/NBK539761/.
- `owner-pack-anat-pdf-06-095` (key 2): https://www.ncbi.nlm.nih.gov/sites/books/NBK559151/, https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/.
- `owner-pack-anat-pdf-06-096` (key 1): https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/, https://pmc.ncbi.nlm.nih.gov/articles/PMC5039902/.
- `owner-pack-anat-pdf-06-097` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC5218987/, https://pmc.ncbi.nlm.nih.gov/articles/PMC4935057/, https://www.ncbi.nlm.nih.gov/sites/books/NBK482410/.
- `owner-pack-anat-pdf-06-099` (key 0): https://pmc.ncbi.nlm.nih.gov/articles/PMC3607722/, https://pmc.ncbi.nlm.nih.gov/articles/PMC5218987/, https://www.ncbi.nlm.nih.gov/sites/books/NBK546633/.

All 335 rows retained; exact placeholder-bearing records decrease 41→1. Five completed fallback rows are not counted as newly available; mask rules are unchanged. Known contextless 04-022 remains unmodified pending separate duplicate disposition (see preceding note). Other repeated learning objectives identified for follow-up include 04-001 / embedded draft-0039, 04-077 / anat-upper-pdf-077 / 05-077 and 04-088 / embedded ID 20, 07-085. No new items, app/manifest, mock or rights changes.

## 2026-12-21 — Independently screened functional-neurology practice batch

- Source register ID: PROJECT-ORIGINAL-DRAFT-CLINICAL-FUNCTIONAL-NEUROLOGY-20261217-0929-SCREENED. Six project-original NEET PG/INI-CET practice drafts; independent AI reviewer checked answer keys, each distractor explanation, source validity, clinical accuracy and relevant learning-objective duplicates. Two precision/reference improvements, original IDs and keys retained. See `question-bank/staging/draft-clinical-functional-neurology-20261217-0929.json` (blob 6e8201025e810048919dc27512aac3fb450eaf50) and `question-bank/staging/audited-draft-clinical-functional-neurology-20261217-0929-20261221.json` (blob 31a51a936fbaf102e5f83803e1b8d64acb794bd1) for per-item references, decisions and limitations. The author and independent auditor documented later material overlaps for withholding; do not count these staged duplicates. Full-bank validator and CI are required before merge; no qualified medical approval is claimed. Practice-only, not verified timed mocks.


## Renal physiology high-difficulty original batch (2026-12-26)

- `PROJECT-ORIGINAL-DRAFT-RENAL-HARD-20261226`: 100 independently authored original questions in `question-bank/batches/draft-physiology-renal-hard-20261226.json` (SHA-256 `5e2c3432860793481816ce13b32cf8d119dd0041b118f7634a32e244bb66887f`). Scope aligned to eight lecture headings supplied by the owner; no proprietary question-bank or private lecture content used; not verified PYQs. Individual items cite medical literature; independent AI checks of keys, distractors and factual claims plus exact ID/stem and TF-IDF candidate overlap screening against 4,994 registered and 214 embedded items. Revised identified substantive overlaps before integration. 90 Hard / 10 Moderate, 100 distinct stems. Repository validator passed all 5,094 registered unique stems across 118 batches; offline production loader logic test increased playable questions from 5,121 to 5,221 and admitted all 100 into practice, zero into verified mocks. Qualified medical review remains pending; no claim of medical approval or physical Safari test.

## Physiology priority hard practice batches (2026-12-27)

- `PROJECT-ORIGINAL-PRIORITY-HARD-20261227-ADRENAL-REPRO`: 100 original questions (20 Endocrine physiology; 80 Reproductive physiology). SHA-256 `172e9c89ca002f40ec34157a228b9ed1b5258ff850c09b20890b782ebfd97722`.
- `PROJECT-ORIGINAL-PRIORITY-HARD-20261227-RENAL-TUBULAR`: 100 original questions (Renal physiology and acid-base). SHA-256 `fe9d36a95a3dc86bd2512bb1399f33b2a856f8f66b3588c92ac7704f8bf542f0`.
- `PROJECT-ORIGINAL-PRIORITY-HARD-20261227-MEMBRANE`: 100 original questions (40 General and cellular physiology; 60 Nerve and muscle). SHA-256 `1d3966d718ed21633d109f619cafabfc601f317fc4165c46d05530bf8d6e9e4d`.

Aligned to user-supplied lecture headings; no proprietary questions or private lecture material reproduced, not verified PYQs. Public medical references are documented on each item. Three authors and independent AI coordinator screened stems, keyed answers, calculations, selected distractors and candidate overlaps; revised identified issues before registration. Exact ID and normalized stem checks against the 5,094 registered items and 214 embedded records passed; TF-IDF similarity candidates were manually reviewed, with materially overlapping renal items rewritten. No new warning pairs from the repository validator; prior 22 warnings remain. Full validator: 5,394 unique registered stems across 121 batches; offline production loader logic: 5,221 to 5,521 total playable, 300 new practice items, 0 verified mocks. See `question-bank/staging/priority-hard-20261227-review.json` for per-item references and difficulty targets. Target 210 Hard and 90 Very hard (editorial, uncalibrated); schema only supports Hard, all 300 d=Hard. Medical review pending, draft and practice-only; no physical-device or clinician approval claim.

## Ophthalmology revision sprint (2026-12-28)

- PROJECT-ORIGINAL-OPH-REVISION-20261228: 55 added Hard original AI practice drafts aligned to owner-supplied revision topics (40 lens and cataract, 8 ocular anatomy and physiology, 3 retina and vitreous, 3 glaucoma, 1 paediatric ophthalmology and squint). Five candidate items withheld due to overlap with existing learning objectives. No private coaching-bank questions reproduced; not verified PYQs. 19 existing questions received source-backed concept-first explanation upgrades, eight also received option revisions; IDs, stems, keyed answer indices, difficulty, status and rights retained. See `question-bank/evidence/ophthalmology-revision-sprint-20261228.json` for per-ID references, fields and withheld candidates. Repository validator logic passed 5,449 registered unique stems across 124 batches, 22 pre-existing similarity warnings and no new warnings; Node validator and strict explanation audit passed all 74 affected records. Offline app loader on complete registered bank: 5,521 to 5,576 playable, all 55 new, no existing ID loss, zero verified mocks. Difficulty is editorial, medical review pending; no claim of qualified medical approval or physical device test.

## Ophthalmology supplied-PDF concept-guided sprint (2026-12-28)

- PROJECT-ORIGINAL-OPH-PDF-CONCEPTS-20261228: 42 original Hard AI practice drafts (30 Lens and cataract, 6 Ocular anatomy and physiology, 5 Glaucoma, 1 Ocular trauma). Owner-provided PDFs served as topic-prioritization evidence only; no verbatim/proprietary question, explanation or imagery copied, no official or independently verified past-exam attribution. 190 detected headings in first source and 264 listed in second; normalized stem screening identified 115 matches and another 11 close-match candidates; generic or truncated image stems can affect counts. Three newly written candidates withheld for repeated learning objectives. Per-item verified educational references, concept inventory and limitations: `question-bank/evidence/ophthalmology-pdf-concept-sprint-20261228.json`. Validator logic passed 5,491 registered unique stems across 127 batches; 22 existing similarity warnings and zero new. Actual Node validator and strict explanation audit passed all 42 additions. Full offline practice-loader logic: 5,576 to 5,618 playable, zero existing IDs lost and zero verified mocks. Draft practice only; qualified review pending. No claim of medical approval, full semantic deduplication or device testing.


## 2026-12-29 — Dermatology Day 1 (60 original hard practice items)

- Scope: owner-supplied lecture screenshot: skin layers and epidermal cells, common skin conditions, adnexal disorders, melanin disorders and skin cancers. Canonical chapter names unchanged.
- General concept check against owner-supplied 8 Yr PYQs INI & NEET (PDF pages 3557, 3612–3622, 3631; epidermal cells, pigment disorders, acne) and Deep Decode Part 1 (PDF page 514, general cutaneous malignancy concept; no dedicated dermatology subject). No stems, options, explanations, images or exam-year labels copied or imported. All questions are newly written, not verified PYQs or private lecture questions.
- Independent AI content screening: each 20-item author group reviewed by a different reviewer; revised ambiguity and distractor plausibility (notably follicular occlusion and Hurley staging, pigment incontinence, lentigo maligna, changing actinic keratoses). Source references below are question-specific; original content remains pending qualified medical review, draft practice-only.
- Release proof: full registered validator passed 5,551 unique stems / 128 batches; strict explanation audit 60/60; actual app loader and canonical mapping test 5,618 → 5,678 playable, Dermatology 22 → 82, old playable IDs preserved, verified mock pool unchanged. Answer positions balanced 15 each; distractor rationales remapped to option display order. No new exact or flagged near-duplicate stems in the validation scan; semantic screening is not a guarantee of exhaustiveness.

### Reference and answer-key ledger

- `derm-day1-20261229-a-001` (key 0): Epithelial barrier repair and prevention of allergy: https://pmc.ncbi.nlm.nih.gov/articles/PMC6436854/; StatPearls, Dermatopathology Epidermis Histology: https://www.ncbi.nlm.nih.gov/sites/books/NBK592423/
- `derm-day1-20261229-a-002` (key 2): Epithelial barrier repair and prevention of allergy: https://pmc.ncbi.nlm.nih.gov/articles/PMC6436854/; StatPearls, Anatomy Skin (Integument), Epidermis: https://www.ncbi.nlm.nih.gov/books/NBK470464/
- `derm-day1-20261229-a-003` (key 3): StatPearls, Dermatopathology Epidermis Histology: https://www.ncbi.nlm.nih.gov/sites/books/NBK592423/
- `derm-day1-20261229-a-004` (key 0): StatPearls, Dermatopathology Epidermis Histology: https://www.ncbi.nlm.nih.gov/sites/books/NBK592423/; StatPearls, Histology Meissner Corpuscle: https://www.ncbi.nlm.nih.gov/books/NBK518980/; NCBI Neuroscience, mechanoreceptors: https://www.ncbi.nlm.nih.gov/books/NBK10895/
- `derm-day1-20261229-a-005` (key 1): StatPearls, Dermatopathology Epidermis Histology: https://www.ncbi.nlm.nih.gov/sites/books/NBK592423/; Heparanase inhibitors and basement membrane assembly, Basement membrane section: https://pmc.ncbi.nlm.nih.gov/articles/PMC5070419/
- `derm-day1-20261229-a-006` (key 1): Heparanase inhibitors and basement membrane assembly, Basement membrane section: https://pmc.ncbi.nlm.nih.gov/articles/PMC5070419/
- `derm-day1-20261229-a-007` (key 0): NCBI Bookshelf, Keratin Intermediate Filaments and Diseases of the Skin: https://www.ncbi.nlm.nih.gov/books/NBK6247/
- `derm-day1-20261229-a-008` (key 2): DermNet, Inflammatory skin diseases: https://dermnetnz.org/cme/dermatopathology/inflammatory-skin-diseases
- `derm-day1-20261229-a-009` (key 3): DermNet, Glossary of dermatopathological terms: https://dermnetnz.org/topics/dermatopathological-terminology
- `derm-day1-20261229-a-010` (key 0): DermNet, Inflammatory skin diseases: https://dermnetnz.org/cme/dermatopathology/inflammatory-skin-diseases
- `derm-day1-20261229-a-011` (key 0): DermNet, Terminology in dermatology: https://dermnetnz.org/topics/terminology
- `derm-day1-20261229-a-012` (key 1): Clinical Methods, Office Techniques for Dermatologic Diagnosis: https://www.ncbi.nlm.nih.gov/books/NBK212/
- `derm-day1-20261229-a-013` (key 1): DermNet, Terminology in dermatology: https://dermnetnz.org/topics/terminology
- `derm-day1-20261229-a-014` (key 2): DermNet, Terminology in dermatology: https://dermnetnz.org/topics/terminology; DermNet, What is dermatopathology? https://dermnetnz.org/topics/dermatopathology; Lichen simplex chronicus histopathology: https://www.nature.com/articles/s41379-019-0400-z; StatPearls: https://www.ncbi.nlm.nih.gov/books/NBK499991/
- `derm-day1-20261229-a-015` (key 2): StatPearls, Histology Dermis: https://www.ncbi.nlm.nih.gov/books/NBK535346/; DermNet, Structure of normal skin: https://dermnetnz.org/topics/the-structure-of-normal-skin
- `derm-day1-20261229-a-016` (key 2): StatPearls, Anatomy Skin (Integument), Epidermis: https://www.ncbi.nlm.nih.gov/books/NBK470464/
- `derm-day1-20261229-a-017` (key 3): StatPearls, Histology Meissner Corpuscle: https://www.ncbi.nlm.nih.gov/books/NBK518980/; StatPearls, Dermatopathology Epidermis Histology: https://www.ncbi.nlm.nih.gov/sites/books/NBK592423/; NCBI Neuroscience, mechanoreceptors: https://www.ncbi.nlm.nih.gov/books/NBK10895/
- `derm-day1-20261229-a-018` (key 1): Epithelial barrier repair and prevention of allergy: https://pmc.ncbi.nlm.nih.gov/articles/PMC6436854/
- `derm-day1-20261229-a-019` (key 3): National Academies, Overview of Vitamin D: https://www.ncbi.nlm.nih.gov/books/NBK56061/
- `derm-day1-20261229-a-020` (key 3): DermNet, Glossary of dermatopathological terms: https://dermnetnz.org/topics/dermatopathological-terminology; UV-induced keratinocyte apoptosis: https://pmc.ncbi.nlm.nih.gov/articles/PMC2291295/
- `derm-day1-20261229-b-001` (key 1): DermNet, What causes acne? https://dermnetnz.org/topics/what-causes-acne; educational reference for an original practice question. DermNet, Comedonal acne https://dermnetnz.org/topics/comedonal-acne and Topical therapy for acne https://dermnetnz.org/cme/follicular/topical-therapy-for-acne.
- `derm-day1-20261229-b-002` (key 3): DermNet, Acne fulminans https://dermnetnz.org/topics/acne-fulminans; Follicular occlusion syndrome https://dermnetnz.org/topics/follicular-occlusion-syndrome; educational reference for an original practice question.
- `derm-day1-20261229-b-003` (key 1): DermNet, Rosacea https://dermnetnz.org/topics/rosacea; Periorificial dermatitis https://dermnetnz.org/topics/periorificial-dermatitis; educational reference for an original practice question.
- `derm-day1-20261229-b-004` (key 3): DermNet, Malassezia folliculitis https://dermnetnz.org/topics/malassezia-folliculitis; Wood lamp skin examination https://dermnetnz.org/topics/wood-lamp-skin-examination; educational reference for an original practice question. DermNet, Gram-negative folliculitis https://dermnetnz.org/topics/gram-negative-folliculitis.
- `derm-day1-20261229-b-005` (key 2): DermNet, Periorificial dermatitis https://dermnetnz.org/topics/periorificial-dermatitis; DermNet CME https://dermnetnz.org/cme/follicular/perioral-dermatitis; educational reference for an original practice question.
- `derm-day1-20261229-b-006` (key 3): DermNet, Hidradenitis suppurativa https://dermnetnz.org/topics/hidradenitis-suppurativa; Assessment tools and phenotype classification for hidradenitis suppurativa https://www.cidjournal.com/article/S0738-081X%2823%2900095-0/fulltext; educational reference for an original practice question.
- `derm-day1-20261229-b-007` (key 3): DermNet, Follicular occlusion syndrome https://dermnetnz.org/topics/follicular-occlusion-syndrome; Lichen planopilaris https://dermnetnz.org/topics/lichen-planopilaris; educational reference for an original practice question.
- `derm-day1-20261229-b-008` (key 1): DermNet, Miliaria https://dermnetnz.org/topics/miliaria; educational reference for an original practice question.
- `derm-day1-20261229-b-009` (key 1): American Academy of Family Physicians, Hyperhidrosis: Management Options https://www.aafp.org/afp/2018/0601/p729; NCBI Bookshelf, Anatomy, Skin, Sudoriferous Gland https://www.ncbi.nlm.nih.gov/sites/books/NBK513244/; educational reference for an original practice question.
- `derm-day1-20261229-b-010` (key 2): DermNet, Alopecia areata https://dermnetnz.org/topics/alopecia-areata; Trichotillomania https://dermnetnz.org/topics/trichotillomania; Telogen effluvium https://dermnetnz.org/topics/telogen-effluvium; educational reference for an original practice question.
- `derm-day1-20261229-b-011` (key 0): DermNet, Telogen effluvium https://dermnetnz.org/topics/telogen-effluvium; Anagen effluvium https://dermnetnz.org/topics/anagen-effluvium; Female pattern hair loss https://dermnetnz.org/topics/female-pattern-hair-loss; educational reference for an original practice question.
- `derm-day1-20261229-b-012` (key 0): DermNet, Anagen effluvium https://dermnetnz.org/topics/anagen-effluvium; educational reference for an original practice question.
- `derm-day1-20261229-b-013` (key 2): DermNet, Lichen planopilaris https://dermnetnz.org/topics/lichen-planopilaris; Review https://pmc.ncbi.nlm.nih.gov/articles/PMC9133245/; educational reference for an original practice question.
- `derm-day1-20261229-b-014` (key 1): DermNet, Nail psoriasis https://dermnetnz.org/topics/nail-psoriasis; Optimal management of nail disease in patients with psoriasis https://pmc.ncbi.nlm.nih.gov/articles/PMC5683109/; educational reference for an original practice question.
- `derm-day1-20261229-b-015` (key 0): DermNet, Vitiligo https://dermnetnz.org/topics/vitiligo; Achromic naevus https://dermnetnz.org/topics/achromic-naevus; Piebaldism https://dermnetnz.org/topics/piebaldism; educational reference for an original practice question.
- `derm-day1-20261229-b-016` (key 2): DermNet, Vitiligo https://dermnetnz.org/topics/vitiligo; educational reference for an original practice question. Review, Deciphering skin re-pigmentation patterns in vitiligo https://pmc.ncbi.nlm.nih.gov/articles/PMC7249724/.
- `derm-day1-20261229-b-017` (key 0): DermNet, Piebaldism https://dermnetnz.org/topics/piebaldism; Albinism https://dermnetnz.org/topics/albinism; GeneReviews Chediak-Higashi syndrome https://www.ncbi.nlm.nih.gov/books/NBK5188/; educational reference for an original practice question.
- `derm-day1-20261229-b-018` (key 2): GeneReviews, Hermansky-Pudlak Syndrome https://www.ncbi.nlm.nih.gov/sites/books/NBK1287/; Chediak-Higashi Syndrome https://www.ncbi.nlm.nih.gov/books/NBK5188/; educational reference for an original practice question.
- `derm-day1-20261229-b-019` (key 3): DermNet, Melasma https://dermnetnz.org/topics/melasma; Wood lamp skin examination https://dermnetnz.org/topics/wood-lamp-skin-examination; educational reference for an original practice question. NCBI Bookshelf, Melasma https://www.ncbi.nlm.nih.gov/books/NBK459271/.
- `derm-day1-20261229-b-020` (key 0): DermNet, Postinflammatory hyperpigmentation https://dermnetnz.org/topics/postinflammatory-hyperpigmentation; NCBI Bookshelf https://www.ncbi.nlm.nih.gov/books/NBK559150/; educational reference for an original practice question. Histopathological patterns of postinflammatory hyperpigmentation https://doi.org/10.1111/cup.12849.
- `derm-day1-20261229-c-001` (key 1): Original clinical item; DermNet, Guttate psoriasis, https://dermnetnz.org/topics/guttate-psoriasis; DermNet, Pityriasis rosea, https://dermnetnz.org/topics/pityriasis-rosea; Inflammatory Diseases of the Dermis and Epidermis, https://clinicalpub.com/inflammatory-diseases-of-the-dermis-and-epidermis/; Modern Pathology, https://www.nature.com/articles/s41379-019-0400-z
- `derm-day1-20261229-c-002` (key 3): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/lichen-planus; DermNet https://dermnetnz.org/topics/lichen-planus-pathology
- `derm-day1-20261229-c-003` (key 3): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/pityriasis-rosea; DermNet https://dermnetnz.org/topics/guttate-psoriasis
- `derm-day1-20261229-c-004` (key 1): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/seborrhoeic-dermatitis; DermNet https://dermnetnz.org/topics/sebopsoriasis
- `derm-day1-20261229-c-005` (key 0): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/photocontact-dermatitis; DermNet https://dermnetnz.org/topics/phototesting
- `derm-day1-20261229-c-006` (key 0): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/fixed-drug-eruption
- `derm-day1-20261229-c-007` (key 2): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/acute-generalised-exanthematous-pustulosis; DermNet https://dermnetnz.org/topics/acute-generalised-exanthematous-pustulosis-pathology
- `derm-day1-20261229-c-008` (key 3): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/tinea-incognito; DermNet https://dermnetnz.org/topics/tinea-incognito-pathology
- `derm-day1-20261229-c-009` (key 2): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/scabies
- `derm-day1-20261229-c-010` (key 2): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/eczema-herpeticum
- `derm-day1-20261229-c-011` (key 0): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/basal-cell-carcinoma-pathology; DermNet https://dermnetnz.org/topics/squamous-cell-carcinoma-pathology
- `derm-day1-20261229-c-012` (key 1): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/basal-cell-carcinoma-pathology; DermNet https://dermnetnz.org/topics/mohs-micrographic-surgery
- `derm-day1-20261229-c-013` (key 2): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/cutaneous-squamous-cell-carcinoma; DermNet https://dermnetnz.org/topics/squamous-cell-carcinoma-pathology
- `derm-day1-20261229-c-014` (key 2): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/squamous-cell-carcinoma-in-situ-pathology; DermNet https://dermnetnz.org/topics/intraepidermal-squamous-cell-carcinoma; DermNet https://dermnetnz.org/cme/dermatopathology/cutaneous-tumours
- `derm-day1-20261229-c-015` (key 1): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/actinic-keratosis; DermNet https://dermnetnz.org/topics/cutaneous-squamous-cell-carcinoma
- `derm-day1-20261229-c-016` (key 1): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/melanoma-pathology; DermNet https://dermnetnz.org/topics/nodular-melanoma
- `derm-day1-20261229-c-017` (key 0): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/lentigo-maligna-and-lentigo-maligna-melanoma-dermoscopy; DermNet https://dermnetnz.org/topics/melanoma-pathology
- `derm-day1-20261229-c-018` (key 3): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/acral-lentiginous-melanoma-dermoscopy
- `derm-day1-20261229-c-019` (key 0): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/merkel-cell-carcinoma-pathology
- `derm-day1-20261229-c-020` (key 3): Original clinical item; medical reference: DermNet https://dermnetnz.org/topics/mycosis-fungoides-pathology
