-- Piece 3: real accounts, owner-only rows, private storage and API tokens.
-- Run after 0001_init.sql and 0002_remix.sql. This file does not change either.

-- ---------------------------------------------------------------------------
-- 1. Remove the anonymous workspace policies from 0002.
--    Nobody without a session can read or write someone else's kit or remix.
-- ---------------------------------------------------------------------------
drop policy if exists "Read anonymous brand kits" on public.brand_kits;
drop policy if exists "Write anonymous brand kits" on public.brand_kits;
drop policy if exists "Update anonymous brand kits" on public.brand_kits;
drop policy if exists "Delete anonymous brand kits" on public.brand_kits;
drop policy if exists "Read anonymous remixes" on public.remixes;
drop policy if exists "Write anonymous remixes" on public.remixes;
drop policy if exists "Update anonymous remixes" on public.remixes;
drop policy if exists "Delete anonymous remixes" on public.remixes;

-- Old rows without an owner are unreachable after this migration.
delete from public.remixes where user_id is null;
delete from public.brand_kits where user_id is null;

-- Every row now belongs to a real account.
alter table public.brand_kits alter column user_id set not null;
alter table public.remixes alter column user_id set not null;

-- Owner-only policies (re-created so a re-run is deterministic).
drop policy if exists "Read own brand kits" on public.brand_kits;
create policy "Read own brand kits"
  on public.brand_kits for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Insert own brand kits" on public.brand_kits;
create policy "Insert own brand kits"
  on public.brand_kits for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Update own brand kits" on public.brand_kits;
create policy "Update own brand kits"
  on public.brand_kits for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Delete own brand kits" on public.brand_kits;
create policy "Delete own brand kits"
  on public.brand_kits for delete to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Read own remixes" on public.remixes;
create policy "Read own remixes"
  on public.remixes for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Insert own remixes" on public.remixes;
create policy "Insert own remixes"
  on public.remixes for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Update own remixes" on public.remixes;
create policy "Update own remixes"
  on public.remixes for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Delete own remixes" on public.remixes;
create policy "Delete own remixes"
  on public.remixes for delete to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- 2. Personal API tokens for the MCP server.
--    Only a SHA-256 hash is stored. The raw token is shown once at creation.
-- ---------------------------------------------------------------------------
create table if not exists public.api_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  token_prefix text not null,
  token_hash text not null unique,
  created_at timestamptz not null default now(),
  last_used_at timestamptz
);

comment on table public.api_tokens is
  'Personal tokens for the MCP server. token_hash = sha256(raw token), hex.';

create index if not exists api_tokens_user_idx on public.api_tokens (user_id);
create index if not exists api_tokens_hash_idx on public.api_tokens (token_hash);

alter table public.api_tokens enable row level security;

drop policy if exists "Read own tokens" on public.api_tokens;
create policy "Read own tokens"
  on public.api_tokens for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Insert own tokens" on public.api_tokens;
create policy "Insert own tokens"
  on public.api_tokens for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Delete own tokens" on public.api_tokens;
create policy "Delete own tokens"
  on public.api_tokens for delete to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.api_tokens from anon;
grant select, insert, delete on public.api_tokens to authenticated;

-- ---------------------------------------------------------------------------
-- 3. Storage: the brand-assets bucket is private and owner-only.
--    Objects live under "{auth.uid()}/{file}.webp".
--    The upload API returns long-lived signed URLs for the preview.
-- ---------------------------------------------------------------------------
update storage.buckets set public = false where id = 'brand-assets';

drop policy if exists "Public read of brand assets" on storage.objects;
drop policy if exists "Own brand assets read" on storage.objects;
drop policy if exists "Own brand assets insert" on storage.objects;
drop policy if exists "Own brand assets update" on storage.objects;
drop policy if exists "Own brand assets delete" on storage.objects;

create policy "Own brand assets read"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Own brand assets insert"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Own brand assets update"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Own brand assets delete"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'brand-assets'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
