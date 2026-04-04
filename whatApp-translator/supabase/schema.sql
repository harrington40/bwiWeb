-- ============================================================
-- WhatApp Translator — Supabase SQL Schema
-- Run this in the Supabase SQL Editor (Settings → SQL Editor)
-- ============================================================

-- ── Extensions ──────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ── Profiles ────────────────────────────────────────────────
-- Mirrors every Supabase Auth user: created automatically
-- by the trigger below when a new user signs up.

create table if not exists public.profiles (
  id               uuid primary key references auth.users (id) on delete cascade,
  email            text not null,
  display_name     text not null default '',
  preferred_language text not null default 'en',
  avatar_url       text,
  created_at       timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read any profile (needed for contact search)
create policy "profiles_select" on public.profiles
  for select using (true);

-- Users can only update their own profile
create policy "profiles_update" on public.profiles
  for update using (auth.uid() = id);

-- ── Conversations ────────────────────────────────────────────
create table if not exists public.conversations (
  id             uuid primary key default uuid_generate_v4(),
  participant_a  uuid not null references public.profiles (id) on delete cascade,
  participant_b  uuid not null references public.profiles (id) on delete cascade,
  language_a     text not null,
  language_b     text not null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint unique_pair unique (participant_a, participant_b)
);

alter table public.conversations enable row level security;

create policy "conversations_select" on public.conversations
  for select using (
    auth.uid() = participant_a or auth.uid() = participant_b
  );

create policy "conversations_insert" on public.conversations
  for insert with check (
    auth.uid() = participant_a
  );

create policy "conversations_update" on public.conversations
  for update using (
    auth.uid() = participant_a or auth.uid() = participant_b
  );

-- Keep updated_at current
create or replace function public.touch_conversations_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger conversations_updated_at
  before update on public.conversations
  for each row execute procedure public.touch_conversations_updated_at();

-- ── Messages ─────────────────────────────────────────────────
create table if not exists public.messages (
  id                  uuid primary key default uuid_generate_v4(),
  conversation_id     uuid not null references public.conversations (id) on delete cascade,
  sender_id           uuid not null references public.profiles (id) on delete cascade,
  original_text       text not null,
  original_language   text not null,
  translated_text     text,
  target_language     text not null,
  provider            text check (provider in ('deepseek', 'openai')),
  status              text not null default 'sent'
                        check (status in ('sent', 'translated', 'translation_failed')),
  created_at          timestamptz not null default now()
);

create index idx_messages_conversation_id on public.messages (conversation_id, created_at);

alter table public.messages enable row level security;

create policy "messages_select" on public.messages
  for select using (
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (c.participant_a = auth.uid() or c.participant_b = auth.uid())
    )
  );

create policy "messages_insert" on public.messages
  for insert with check (
    sender_id = auth.uid() and
    exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and (c.participant_a = auth.uid() or c.participant_b = auth.uid())
    )
  );

-- Only backend (service role) should update message status
-- so no update policy for authenticated users is defined here.

-- ── Auth trigger: create profile on sign-up ──────────────────
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, display_name, preferred_language)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'preferred_language', 'en')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
