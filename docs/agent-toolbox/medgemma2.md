# MedGemma 2 evaluation and agent learning protocol
Research date: 2026-12-08. Google release: 2026-12-03.
Sources:
- https://developers.google.com/health-ai-developer-foundations/medgemma/model-card
- https://developers.google.com/health-ai-developer-foundations/medgemma/get-started
- https://www.research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/

## Scope
NEET PG education only. No patient data or clinical decision support. MedGemma is a candidate second-opinion model, not a medical authority. No automatic promotion of draft questions.
## Agent procedure
Researcher: retrieve current authoritative references (MoHFW, WHO, standard textbooks where legally accessible); record edition/date and exact supporting section. Never invent citations.
Author: generate original four-option single-best-answer items, clinical and conceptual; explain every distractor; follow existing schema.
Medical auditor: independently solve blinded items before seeing author answer; verify reference support and flag disagreements, ambiguity, outdated guidance and numerical errors. MedGemma may assist once a validated endpoint exists; model agreement alone is insufficient.
Coverage auditor: compare topic coverage and semantic duplicates, report actual counts.
QA: use held-out NEET PG-style original cases with independently verified keys, stratified by subject, including Indian national programmes and image-based cases with documented rights. Compare current model against E4B and optionally 26B on answer accuracy, citation entailment, distractor quality, hallucination, abstention, latency and cost. Record model version and failures. No benchmark leakage.
Coordinator: quarantine disagreements and retain pending medical review. Qualified human review and rights checks remain mandatory for verified mocks.
## Deployment gate
E4B mixed precision requires roughly 4–5 GB inference memory and 12 GB recommended device memory; full precision roughly 18 GB inference memory. 26B requires roughly 58 GB inference memory. Do not install on the existing small Railway service or Vercel function. Evaluate on compatible authorized hardware or approved hosted endpoint; no paid compute without owner approval. Check HAI-DEF terms before use. Keep credentials server-side. Use licensed or synthetic data only.
## Learning strategy
Start with reference-grounded prompting and reusable review rubrics, then benchmark. Consider fine-tuning only with rights-cleared, medically reviewed training data and separate evaluation sets. This document is a protocol, not evidence of model installation, training or evaluation.
