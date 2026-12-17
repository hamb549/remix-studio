-- Piece 2: brand kit fields, remix content and asset maps.
-- Run after 0001_init.sql. This file only adds columns, policies and a bucket.

-- ---------------------------------------------------------------------------
-- brand_kits: the fields the brand screen edits
-- ---------------------------------------------------------------------------
alter table public.brand_kits
  add column if not exists tagline text not null default '',
  add column if not exists description text not null default '',
  add column if not exists category text not null default 'Restaurant',
  add column if not exists audience text not null default '',
  add column if not exists cta text not null default '',
  add column if not exists links jsonb not null default '[]'::jsonb,
  add column if not exists assets jsonb not null default '{}'::jsonb;

comment on column public.brand_kits.assets is
  'Logo and photo records, with original size, WebP size and sharpened 2x size.';

-- ---------------------------------------------------------------------------
-- remixes: content, image map and the device used for the preview
-- ---------------------------------------------------------------------------
alter table public.remixes
  add column if not exists content jsonb not null default '{}'::jsonb,
  add column if not exists asset_map jsonb not null default '{}'::jsonb,
  add column if not exists device text not null default 'desktop',
  add column if not exists template_name text not null default '',
  add column if not exists brand_name text not null default '';

comment on column public.remixes.content is
  'Headline, subheadline, about, services, call to action and contact.';
comment on column public.remixes.asset_map is
  'Template image slot id -> brand asset id, "original" or "none".';

-- Device check, added separately so re-runs stay safe.
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'remixes_device_check'
  ) then
    alter table public.remixes
      add constraint remixes_device_check
      check (device in ('phone', 'tablet', 'desktop'));
  end if;
end;
$$;

create index if not exists remixes_updated_idx on public.remixes (updated_at desc);

-- ---------------------------------------------------------------------------
-- Anonymous workspace access until auth screens exist.
-- Rows with a user_id stay private; only rows without an owner are readable
-- and writable with the anon key.
-- ---------------------------------------------------------------------------
drop policy if exists "Read anonymous brand kits" on public.brand_kits;
create policy "Read anonymous brand kits"
  on public.brand_kits for select
  to authenticated, anon
  using (user_id is null);

drop policy if exists "Write anonymous brand kits" on public.brand_kits;
create policy "Write anonymous brand kits"
  on public.brand_kits for insert
  to authenticated, anon
  with check (user_id is null);

drop policy if exists "Update anonymous brand kits" on public.brand_kits;
create policy "Update anonymous brand kits"
  on public.brand_kits for update
  to authenticated, anon
  using (user_id is null)
  with check (user_id is null);

drop policy if exists "Delete anonymous brand kits" on public.brand_kits;
create policy "Delete anonymous brand kits"
  on public.brand_kits for delete
  to authenticated, anon
  using (user_id is null);

drop policy if exists "Read anonymous remixes" on public.remixes;
create policy "Read anonymous remixes"
  on public.remixes for select
  to authenticated, anon
  using (user_id is null);

drop policy if exists "Write anonymous remixes" on public.remixes;
create policy "Write anonymous remixes"
  on public.remixes for insert
  to authenticated, anon
  with check (user_id is null);

drop policy if exists "Update anonymous remixes" on public.remixes;
create policy "Update anonymous remixes"
  on public.remixes for update
  to authenticated, anon
  using (user_id is null)
  with check (user_id is null);

drop policy if exists "Delete anonymous remixes" on public.remixes;
create policy "Delete anonymous remixes"
  on public.remixes for delete
  to authenticated, anon
  using (user_id is null);

-- ---------------------------------------------------------------------------
-- Storage: public bucket for processed brand assets.
-- Uploads use the service role key on the server; the anon key can only read.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('brand-assets', 'brand-assets', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read of brand assets" on storage.objects;
create policy "Public read of brand assets"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'brand-assets');
