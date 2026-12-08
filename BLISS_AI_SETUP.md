# Bliss AI setup

The website calls an authenticated Supabase Edge Function. The model key is stored in Supabase.

## One-time setup

1. Create a Supabase personal access token from the Supabase account dashboard.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**. Add:
   - Name: `SUPABASE_ACCESS_TOKEN`
   - Value: the Supabase personal access token
3. In the Supabase dashboard for project `smnikuwcjoemszchzdhn`, open **Edge Functions → Secrets** and add:
   - Name: `GEMINI_API_KEY`
   - Value: the existing Gemini API key for general tutoring, coaching and quiz modes
   Keep the key in the Supabase secret store.
4. In GitHub, open **Actions → Deploy Bliss AI Edge Function → Run workflow**. Wait for the deployment job to finish successfully.
5. The optional `GEMINI_MODEL` secret selects the Gemini model. The default is defined in `supabase/functions/bliss-ai/index.ts`.
6. Open Bliss, sign in to Ponnu's profile, and test the Bliss AI button.

The workflow also deploys automatically when the Edge Function source or Supabase config changes.

## Security notes

- The function requires a valid Supabase user session (`verify_jwt = true`).
- Source-checked responses use the bundled ledger and work without a model key.
- The browser sends only the user's recent chat turns and aggregate study statistics.
- Chat transcripts are not written into the study-progress table.
- The function restricts browser origins to the configured Studio hosts and caps the message history and per-instance request frequency.

## Source-checked study answers

In Bliss AI, send `Evidence: rotator cuff muscles origin insertion`, `Evidence: aortic arch derivatives`, `Evidence: ERP for OCD`, or `Evidence: WHO postnatal contact schedule`. `Evidence:` on its own lists available prompts. The app also recognizes the listed prompts in Ask and Teach without the prefix. API callers can use `mode: "evidence"`.

The Edge Function answers supported prompts directly from [the local evidence ledger](supabase/functions/bliss-ai/evidence-ledger.ts), with the source link, date checked, and evidence type. It does not ask Gemini to interpret a match or create a reference. Unmatched requests in Evidence mode receive an explicit insufficient evidence response. The ledger is a dated set of study notes, not live guideline retrieval. General Gemini tutoring, coaching and quiz modes remain available, and their free-form answers are not independently source-checked.

The pilot contains four source-checked study records and no new MCQs. One research specialist drafted the four records and another independently checked them against their references on 8 December 2026. The ten BLISS role configurations cover the 19 NEET PG subjects and describe future assignments. A role file is not evidence of a running agent or qualified medical approval. Timed mock eligibility is unchanged.
