-- Run once in the Supabase SQL editor (project zyuxtdyswnygtoljlbmt).
create table if not exists public.giveaway_entries (
  id             uuid primary key default gen_random_uuid(),
  entry_id       text not null unique,
  name           text not null,
  email          text not null,
  resource       text not null,        -- e.g. motion:slug, email-template:bold-promo, roadmap:02
  resource_title text,
  created_at     timestamptz not null default now()
);

-- One entry per person per resource (case-insensitive email); a different resource creates a new entry.
create unique index if not exists giveaway_entries_email_resource_key
  on public.giveaway_entries (lower(email), resource);

-- Only the server (service role key) can read or write. No public policies on purpose.
alter table public.giveaway_entries enable row level security;
