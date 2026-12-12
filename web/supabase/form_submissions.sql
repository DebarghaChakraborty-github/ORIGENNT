-- ORIGENNT website form submissions (run once in the Supabase SQL Editor of the project
-- that launchpad already uses). Every enquiry / contact / careers / partner form on
-- origennt.com is saved here by /api/forms; emails via Web3Forms keep working as before.
CREATE TABLE IF NOT EXISTS public.form_submissions (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  form        TEXT NOT NULL,
  page        TEXT,
  name        TEXT,
  email       TEXT,
  phone       TEXT,
  data        JSONB NOT NULL DEFAULT '{}'::jsonb,
  user_agent  TEXT
);

CREATE INDEX IF NOT EXISTS form_submissions_created_idx ON public.form_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS form_submissions_form_idx ON public.form_submissions (form);

-- Only the server (secret key) may read or write; the public anon key gets nothing.
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;
