# Bliss AI setup

The website UI and Edge Function source are committed separately so the model key never enters the public GitHub Pages bundle.

## One-time setup

1. Create a Supabase personal access token from the Supabase account dashboard.
2. In this GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**. Add:
   - Name: `SUPABASE_ACCESS_TOKEN`
   - Value: the Supabase personal access token
3. In the Supabase dashboard for project `smnikuwcjoemszchzdhn`, open **Edge Functions → Secrets** and add:
   - Name: `OPENAI_API_KEY`
   - Value: an API key created in your OpenAI Platform account
   Do not paste the OpenAI key into GitHub, the website, or a chat message.
4. In GitHub, open **Actions → Deploy Bliss AI Edge Function → Run workflow**. Wait for the deployment job to finish successfully.
5. Optional: add an Edge Function secret named `OPENAI_MODEL` with a supported model name. If omitted, the function uses `gpt-4.1-mini`.
6. Open Bliss, sign in to Ponnu's profile, and test the Bliss AI button.

The workflow also deploys automatically when the Edge Function source or Supabase config changes.

## Security notes

- The function requires a valid Supabase user session (`verify_jwt = true`).
- The OpenAI key is read only from the Supabase Edge Function secret store.
- The browser sends only the user's recent chat turns and aggregate study statistics.
- Chat transcripts are not written into the study-progress table.
- The function restricts browser origins to the GitHub Pages host and limits request size/history and per-instance request frequency.
- OpenAI API usage is billed separately by OpenAI. Set a usage budget/alert in the OpenAI Platform.

If you rename the GitHub Pages host, update the CORS origin in `supabase/functions/bliss-ai/index.ts`.
