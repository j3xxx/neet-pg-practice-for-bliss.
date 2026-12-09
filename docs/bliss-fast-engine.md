# BLISS Fast Engine — phase 1
- The existing validator now uses an indexed candidate filter for its near-duplicate Jaccard checks. Exact IDs/stems, rights, review gates, and warning ordering remain unchanged.
- Run `node scripts/test-fast-engine.mjs` for deterministic parity tests against the original brute-force algorithm.
- Run `node scripts/validate-question-bank.mjs` for full validation before integration; never treat an inventory snapshot as an audit.
- Run `node scripts/bank-inventory.mjs > /tmp/bank-before.json` to capture registered shards. On a later checkout run `node scripts/bank-inventory.mjs /tmp/bank-before.json > /tmp/bank-after.json` to identify new/changed/removed files and metadata. Read changed shards first for author/audit handoffs, then validate all active shards before publishing.
- The snapshot is read-only and does not include staging or embedded legacy questions; preserve existing cross-pool checks.
- No UI, question bank, mock eligibility, agent scheduling, or production changes in this phase. The indexed validator does not replace medical review or semantic auditing.
