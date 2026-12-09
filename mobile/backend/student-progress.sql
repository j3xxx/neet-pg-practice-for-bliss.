-- Apply ONLY in a new, dedicated public-edition Supabase project.
-- Never run on the existing personal study application's database.
begin;
create table if not exists public.student_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 262144),
  updated_at timestamptz not null default now()
);
alter table public.student_progress enable row level security;
alter table public.student_progress force row level security;
revoke all on public.student_progress from anon, authenticated;
grant select, insert, update, delete on public.student_progress to authenticated;
drop policy if exists "own progress" on public.student_progress;
create policy "own progress" on public.student_progress for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- No roles or subscription entitlements are derived from client-editable progress.
commit;
