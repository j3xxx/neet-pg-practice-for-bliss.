# Studio agent toolbox

Use this playbook for each maintenance round. The coordinator owns the handoff and release. This directory is the shared reference for the existing specialist roles.

Adapted for the Studio from [Unnati Tripathi’s AI Delegation Loop](https://unnati-23.github.io/ai-delegation-loop/).

## Process

1. Read the current main branch, AGENTS.md, the relevant agent configs, open PRs, and the most recent report. Start from the current user priority. Use existing decisions and feedback as intake.
2. Define one deliverable, its owner, and its proof checks. Assign independent research, implementation, and QA in parallel when available. Give each shared source file one editor.
3. Use the resources below. Review the diff and resolve failing checks before release. Merge with the tested head and match the production deployment to the merged SHA.
4. Report delivered changes, evidence, known limits, and exact counts where relevant. If an issue recurs, add a check to this playbook or improve the relevant script.

## Resources

| Resource | When to use it | Reviewed |
| --- | --- | --- |
| [Release checks and handoff](release-checks.md) | Every app, content, or AI release | 2026-12-07 |
| [Question schema](../../question-bank/question.schema.json) and [topic map](../../question-bank/topic-map.json) | Before authoring or assigning IDs and topics | 2026-12-07 |
| [Question bank validator](../../scripts/validate-question-bank.mjs) | Before integrating batches and computing inventory | 2026-12-07 |
| [Source register](../../question-bank/SOURCE-REGISTER.md) | When choosing references or reviewing rights | 2026-12-07 |
| [AI deployment workflow](../../.github/workflows/deploy-bliss-ai.yml) | For Edge Function releases and run verification | 2026-12-07 |
