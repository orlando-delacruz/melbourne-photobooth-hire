-- Inquiry "Must Try" roving photographer add-on (DEC-062).
--
-- The contact form gains a required Yes/No radio asking whether to add a
-- roving photographer. The answer is stored as a boolean (Yes = true,
-- No = false) so the admin list and Gmail forward can report it plainly.
-- Existing rows keep their meaning: NULL reads back as No.
-- Idempotent: safe to re-run.
--
-- Run once in the Supabase SQL editor BEFORE deploying the matching code,
-- which inserts into `roving_photographer`.

alter table public.inquiries
  add column if not exists roving_photographer boolean not null default false;

-- Verify with:
--   select column_name, data_type, column_default
--     from information_schema.columns
--    where table_schema = 'public' and table_name = 'inquiries'
--      and column_name = 'roving_photographer';
--   -- expect roving_photographer | boolean | false
