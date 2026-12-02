# Bliss AI setup

The website UI and Edge Function source are committed separately so the model key never enters the public GitHub Pages bundle.

## One-time setup

1. In the Supabase dashboard for project `smnikuwcjoemszchzdhn`, open **Edge Functions → Secrets**.
2. Add `OPENAI_API_KEY` with an API key created in your OpenAI Platform account. Do not paste the key into GitHub, the website, or a chat message.
3. Optional: add `OPENAI_MODEL` with a supported model name. If omitted, the function uses `gpt-4.1-mini`.
4. Deploy this function from the repository root using the Supabase CLI:

   ```bash
   supabase login
   supabase functions deploy bliss-ai --project-ref smnikuwcjoemszchzdhn
   ```

   If prompted, link the project first with `supabase link --project-ref smnikuwcjoemszchzdhn`.

5. Open Bliss, sign in to Ponnu's profile, and test the Bliss AI button.

## Security notes

- The function requires a valid Supabase user session (`verify_jwt = true`).
- The OpenAI key is read only from the Edge Function secret store.
- The browser sends only the user's recent chat turns and aggregate study statistics.
- Chat transcripts are not written into the study-progress table.
- The function restricts browser origins to the GitHub Pages host and limits request size/history and per-instance request frequency.
- OpenAI API usage is billed separately by OpenAI. Set a usage budget/alert in the OpenAI Platform.

If you rename the GitHub Pages host, update the CORS origin in `supabase/functions/bliss-ai/index.ts`.
