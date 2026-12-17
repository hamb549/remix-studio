-- Remix Studio schema
-- Run in the Supabase SQL editor, or with `supabase db push` after linking.
-- Safe to run on an empty project. Re-run after editing: it drops nothing.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- templates
-- ---------------------------------------------------------------------------
create table if not exists public.templates (
  id text primary key,
  slug text not null unique,
  name text not null,
  category text not null check (category in (
    'Restaurant', 'Portfolio', 'Agency', 'SaaS',
    'E-commerce', '3D & Cinematic', 'Editorial', 'Motion'
  )),
  tagline text not null,
  description text not null,
  url text not null,
  poster_url text not null,
  video_url text not null,
  stack jsonb not null default '{}'::jsonb,
  design_system jsonb not null default '{}'::jsonb,
  captured_at timestamptz not null default now(),
  status text not null default 'published'
    check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.templates is
  'One row per studied website. stack and design_system hold the extracted tokens.';
comment on column public.templates.id is
  'Stable slug-style id from the extraction pipeline (e.g. aurora).';

-- ---------------------------------------------------------------------------
-- template_sections
-- ---------------------------------------------------------------------------
create table if not exists public.template_sections (
  id text primary key,
  template_id text not null references public.templates(id) on delete cascade,
  name text not null,
  position integer not null,
  purpose text not null default '',
  copy_text text not null default '',
  font_family text not null default '',
  font_size integer not null default 16,
  line_height integer not null default 24,
  font_weight integer not null default 400,
  layout_position text not null default '',
  layout_beside text not null default '',
  layout_structure text not null default '',
  transition_to_next text not null default '',
  created_at timestamptz not null default now()
);

comment on table public.template_sections is
  'Every section of a studied site, in reading order, with its typography and layout.';

-- ---------------------------------------------------------------------------
-- template_assets
-- ---------------------------------------------------------------------------
create table if not exists public.template_assets (
  id uuid primary key default gen_random_uuid(),
  template_id text not null references public.templates(id) on delete cascade,
  section_id text references public.template_sections(id) on delete cascade,
  kind text not null check (kind in ('image', 'video', 'background', 'icon', 'logo')),
  url text not null,
  alt text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

comment on table public.template_assets is
  'Image, video, background, icon and logo URLs found in each section.';

-- ---------------------------------------------------------------------------
-- template_motions
-- ---------------------------------------------------------------------------
create table if not exists public.template_motions (
  id uuid primary key default gen_random_uuid(),
  template_id text not null references public.templates(id) on delete cascade,
  section_id text references public.template_sections(id) on delete cascade,
  name text not null,
  duration_ms integer not null default 0,
  delay_ms integer not null default 0,
  easing text not null default 'linear',
  note text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

comment on table public.template_motions is
  'Named animations: duration, delay and easing, stored per section.';

-- ---------------------------------------------------------------------------
-- brand_kits
-- ---------------------------------------------------------------------------
create table if not exists public.brand_kits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  accent_color text not null default '#D9532B',
  background_color text not null default '#FFFFFF',
  text_color text not null default '#111110',
  font_display text not null default '',
  font_body text not null default '',
  logo_url text,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.brand_kits is
  'The user''s brand inputs. Used later by the remix generation engine.';

-- ---------------------------------------------------------------------------
-- remixes
-- ---------------------------------------------------------------------------
create table if not exists public.remixes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  template_id text not null references public.templates(id) on delete cascade,
  brand_kit_id uuid references public.brand_kits(id) on delete set null,
  status text not null default 'draft'
    check (status in ('draft', 'generating', 'ready', 'failed')),
  prompt text not null default '',
  preview_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.remixes is
  'A remix job: template + brand kit + generated prompt and preview.';

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists template_sections_template_idx
  on public.template_sections (template_id, position);
create index if not exists template_assets_section_idx
  on public.template_assets (section_id);
create index if not exists template_assets_template_idx
  on public.template_assets (template_id);
create index if not exists template_motions_section_idx
  on public.template_motions (section_id);
create index if not exists brand_kits_user_idx
  on public.brand_kits (user_id);
create index if not exists remixes_user_idx
  on public.remixes (user_id);
create index if not exists remixes_template_idx
  on public.remixes (template_id);

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists templates_set_updated_at on public.templates;
create trigger templates_set_updated_at
  before update on public.templates
  for each row execute function public.set_updated_at();

drop trigger if exists brand_kits_set_updated_at on public.brand_kits;
create trigger brand_kits_set_updated_at
  before update on public.brand_kits
  for each row execute function public.set_updated_at();

drop trigger if exists remixes_set_updated_at on public.remixes;
create trigger remixes_set_updated_at
  before update on public.remixes
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.templates enable row level security;
alter table public.template_sections enable row level security;
alter table public.template_assets enable row level security;
alter table public.template_motions enable row level security;
alter table public.brand_kits enable row level security;
alter table public.remixes enable row level security;

-- Catalog: readable by anyone, writable only by the service role (which
-- bypasses RLS and is used by the extraction pipeline).

drop policy if exists "Read published templates" on public.templates;
create policy "Read published templates"
  on public.templates for select
  to anon, authenticated
  using (status = 'published');

drop policy if exists "Read sections of published templates" on public.template_sections;
create policy "Read sections of published templates"
  on public.template_sections for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.templates t
      where t.id = template_sections.template_id
        and t.status = 'published'
    )
  );

drop policy if exists "Read assets of published templates" on public.template_assets;
create policy "Read assets of published templates"
  on public.template_assets for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.templates t
      where t.id = template_assets.template_id
        and t.status = 'published'
    )
  );

drop policy if exists "Read motions of published templates" on public.template_motions;
create policy "Read motions of published templates"
  on public.template_motions for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.templates t
      where t.id = template_motions.template_id
        and t.status = 'published'
    )
  );

-- Brand kits: each signed-in user sees and edits only their own rows.

drop policy if exists "Read own brand kits" on public.brand_kits;
create policy "Read own brand kits"
  on public.brand_kits for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Insert own brand kits" on public.brand_kits;
create policy "Insert own brand kits"
  on public.brand_kits for insert
  to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Update own brand kits" on public.brand_kits;
create policy "Update own brand kits"
  on public.brand_kits for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Delete own brand kits" on public.brand_kits;
create policy "Delete own brand kits"
  on public.brand_kits for delete
  to authenticated
  using (user_id = (select auth.uid()));

-- Remixes: same rule, scoped to the owner.

drop policy if exists "Read own remixes" on public.remixes;
create policy "Read own remixes"
  on public.remixes for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Insert own remixes" on public.remixes;
create policy "Insert own remixes"
  on public.remixes for insert
  to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Update own remixes" on public.remixes;
create policy "Update own remixes"
  on public.remixes for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Delete own remixes" on public.remixes;
create policy "Delete own remixes"
  on public.remixes for delete
  to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Grants (RLS still applies)
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.templates to anon, authenticated;
grant select on public.template_sections to anon, authenticated;
grant select on public.template_assets to anon, authenticated;
grant select on public.template_motions to anon, authenticated;
grant select, insert, update, delete on public.brand_kits to authenticated;
grant select, insert, update, delete on public.remixes to authenticated;
