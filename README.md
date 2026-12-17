# Remix Studio

A personal platform to study real websites and remix them for your own brand.
Built for Hassan Hassan, restaurant owner and designer.

This version covers pieces 1 to 4: the design system and gallery, the remix
engine, real accounts plus the MCP server, and the live-site extractor that
fills the catalog with real sites and real preview videos.

## Piece 2: the remix engine

- **Brand kit screen** at `/brand`: name, tagline, what the business is,
  category, customers, call to action, accent colour (picker plus hex), heading
  and body fonts, logo, up to six photos, and a list of links.
- **Uploads** go to `/api/assets`, where sharp strips metadata, fixes
  orientation, limits images to 2400px, converts to WebP and makes a sharpened
  2x copy. The UI shows the original size, the WebP size and the 2x size, and
  labels it **sharpened 2x**, not AI upscaled. Files go to Supabase Storage
  (`brand-assets`) when `SUPABASE_SERVICE_ROLE_KEY` is set, otherwise they are
  kept as data URLs in this browser.
- **Remix flow** on every template page: four steps (Brand, Content, Assets,
  Review) in a side sheet on desktop and a full-height sheet on mobile.
- **Local copywriter**: deterministic, category-aware copy for the headline,
  subheadline, about, services and button. Every line is editable, and each
  field has its own "Write it for me" button. If `OPENAI_API_KEY` is set, the
  "Write all for me" button can use a model; otherwise nothing leaves the
  machine. No lorem ipsum, no random strings.
- **Live preview**: real React, not an iframe of a screenshot. The template's
  sections, order, layout, radii and motion timings are rebuilt with the brand
  colour, fonts, logo, photos, copy and links. Phone, tablet and desktop
  widths, with reduced-motion support. The preview is data-driven: each section
  maps to a layout variant (hero, split, grid, gallery, dark panel, footer) and
  the preview lays out from the frame width, not the browser window.
- **Full-screen preview** at `/remix/[id]/preview`, with no app header or
  footer.
- **Save and list**: `/remixes` shows saved remixes with open, duplicate and
  delete (with confirm). Everything works with no backend.

## What is in this version

- **Apple-style design system.** White and near-white surfaces, soft grey
  hairlines, one accent colour, tight large headlines, 20px card corners,
  light and dark mode, one column on phone, up to three on desktop.
- **Home gallery.** Category rail (All + 8 categories), instant search across
  name, tagline, category and stack, and template cards with a looping video
  preview, poster image, name, category, stack and section count.
- **Template study page.** Two panes on desktop (video, site info and stack on
  the left; design system on the right), stacked on mobile. Every section is an
  expandable row with copy, typography, layout, assets, motion and transition.
- **Copy remix prompt.** A long, precise prompt built from the template data
  (never hardcoded). Copies to the clipboard and shows a toast.
- **One restaurant template first:** Aurora, a coastal seafood kitchen. Terra &
  Vine is the second restaurant study.
- **12 templates** across 8 categories: Restaurant, Portfolio, Agency, SaaS,
  E-commerce, 3D & Cinematic, Editorial, Motion.
- **Supabase-ready.** Schema, row level security and seed SQL are included. The
  app reads local seed data when the env vars are missing and Supabase when they
  are present.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other commands:

```bash
npm run typecheck   # tsc --noEmit
npm run build       # production build
npm run seed:sql    # regenerate supabase/seed.sql from lib/catalog
```

## Stack and why

| Choice | Why |
| --- | --- |
| Next.js 15 App Router | Server components render the gallery and the study pages with no client JS for content. Only search, filter, theme and copy are client components. |
| TypeScript | The catalog and the future extraction pipeline need one shared shape. Types live in `lib/types.ts`. |
| Tailwind CSS v4 | Design tokens live in `app/globals.css` as CSS variables, so light and dark mode need no duplicate classes. |
| Hand-written primitives | `components/ui` holds a button, a badge and a toast. No UI kit, so the dependency list stays at four packages. |
| Native `<details>` | Section rows expand without JavaScript and stay accessible. |
| Supabase | Postgres for templates and sections, plus auth and storage later. RLS means the browser key can only read published rows. |
| Placeholder video | Twelve 6-second H.264 clips and posters in `public/templates/`. Replace them when the real capture pipeline exists. |

Dependencies: `next`, `react`, `react-dom`, `@supabase/supabase-js`. `sharp` is a
server-only dependency used by `/api/assets`.

## Where things live

```
app/
  page.tsx                     gallery page (server component)
  loading.tsx                  gallery skeleton
  templates/[slug]/page.tsx    study page (server component)
  templates/[slug]/loading.tsx study skeleton
  globals.css                  design tokens, light and dark
components/
  gallery.tsx                  search + category filter (client)
  template-card.tsx            card with lazy video (client)
  design-system-panel.tsx      palette, fonts, type scale, spacing, radii, buttons
  sections-list.tsx            expandable section rows
  copy-prompt.tsx              clipboard + toast (client)
  ui/                          button, badge, toast primitives
lib/
  types.ts                     data model
  catalog/                     seeded catalog (single source of truth)
  data.ts                      Supabase or local seed, mapped to the same types
  remix-prompt.ts              builds the prompt from template data
  supabase.ts                  client, only when env vars exist
supabase/
  migrations/0001_init.sql     schema, indexes, triggers, RLS, grants
  seed.sql                     generated seed from lib/catalog
```

## Data model

`templates` holds the extracted design system and stack as JSONB.
`template_sections` holds one row per section, with flat typography and layout
columns. `template_assets` and `template_motions` point at a section.
`brand_kits` and `remixes` are ready for the next piece and are scoped to the
signed-in user by RLS.

The app maps Supabase rows to the same `Template` type that the local catalog
uses, so the UI is identical in both modes.

## Supabase setup

The app works without Supabase. Follow these steps only when you want the
database.

1. Create a project at https://supabase.com/dashboard.
2. Open **SQL Editor → New query**, paste `supabase/migrations/0001_init.sql`
   and run it. This creates six tables, indexes, triggers, RLS policies and
   grants.
3. Paste `supabase/migrations/0002_remix.sql` into a new query and run it.
   This adds brand kit fields, remix content and asset maps, and the
   `brand-assets` Storage bucket.
4. Paste `supabase/migrations/0003_auth.sql` into a new query and run it. This
   removes the anonymous policies from 0002, makes brand kits, remixes and
   `api_tokens` owner-only, and makes the storage bucket private.
5. Paste `supabase/seed.sql` into a new query and run it. This loads all 12
   template studies. Re-run it any time with `npm run seed:sql` and paste again.
6. In **Authentication → URL Configuration**, set the site URL to your deployed
   URL and add `https://your-app/auth/callback` as a redirect URL. Email magic
   links use this route.
7. Copy the project URL and the **anon public** key from
   **Project Settings → API**.
8. Create `.env.local`:

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

9. Add `SUPABASE_SERVICE_ROLE_KEY` if you want files in `brand-assets`
   Storage (paths start with the user id) and the HTTP MCP server. This key is
   server only. Never put it in a `NEXT_PUBLIC_` variable. Without it, uploads
   stay in the browser as data URLs and `/api/mcp` answers 503.
10. Restart `npm run dev`. The footer says "Local and cloud data" when the app
    uses the database. Sign in from the header with an email link.
11. On Vercel, add the same variables in **Project → Settings → Environment
    Variables**, then redeploy.

Notes:

- Never commit the service role key. The pipeline that writes extractions should
  run server-side with the service role; the browser gets only the anon key.
- RLS is on for all tables. Anonymous visitors can read published templates,
  sections, assets and motions only. `brand_kits`, `remixes` and `api_tokens`
  are readable and writable only by their `auth.uid()` owner.
- `brand-assets` is a private bucket. Objects live under `{user_id}/…`, the
  policies check that folder, and the upload API returns signed URLs that last
  about a year.
- Without Supabase settings the app runs local-only: no sign-in wall, a "Local
  only, not synced" badge in the brand screen and footer, and kits and remixes
  in IndexedDB. Signing in adds a cloud mirror, it does not replace the local
  copy.
- API tokens for MCP are stored as SHA-256 hashes. Create one at
  `/settings/tokens`; the raw value is shown once.
- Template posters and preview videos are local files in `public/templates/`.
  When real captures arrive, upload them to Storage and store the URL in
  `templates.poster_url` and `templates.video_url`.

## How the remix prompt is made

`lib/remix-prompt.ts` walks the template record: colours, fonts, exact type
scale in px, spacing, radii, buttons, breakpoints, then every section with its
copy, typography, layout, assets, motion timings and transition. It adds brand
placeholders (`[YOUR BRAND NAME]`, `[YOUR ACCENT HEX]` and others) and build
rules. Change the catalog and the prompt changes with it.

## Real sites and the extractor

The gallery mixes two kinds of record:

- **Live capture** — extracted from a real URL by `scripts/extract`, with its own
  palette, fonts, type scale, sections, motion and a recorded preview video.
- **Sample** — four hand-written studies, clearly marked "Sample", kept for
  variety when a capture fails.

```bash
npm run extract -- https://linear.app --category SaaS --name "Linear"
npm run extract --batch scripts/extract/urls.txt
```

Batch lines are `Category | URL | optional name`. The extractor writes
`catalog/<slug>.json` (the record shape used by the app), rebuilds
`lib/catalog/live.ts`, and saves `public/previews/<slug>.mp4` (720×450),
`<slug>-master.mp4` (1440×900), `<slug>.jpg` and `<slug>-full.jpg`. Then run
`npm run seed:sql` and `npm run build`.

Rules it follows:

- One page per run. Headless Chromium at 1440×900, device scale 2, normal user
  agent, 20-second navigation timeout.
- Checks `robots.txt` first and skips a disallowed path with a reason.
- Accepts the default cookie banner once, then records 6 seconds of scrolling at
  25 fps with ffmpeg. The card cut stays under 1.5 MB.
- Reads the DOM and computed styles: colours, fonts, type sizes, spacing,
  radii, buttons, sections, images with absolute URLs, CSS motion and scroll
  libraries, plus the stack guessed from scripts and headers.
- Never downloads the site's images. Only the poster, full-page image and
  video that this project records are stored.

Dev-only tools: `playwright` (run `npx playwright install chromium` once) and
ffmpeg. On a Linux box without Chromium libraries, the extractor uses a local
sysroot at `/tmp/browserlibs` when it exists; a normal desktop needs none of
that.

The eight seeded captures are Gjelina (Restaurant), Brittany Chiang
(Portfolio), Instrument (Agency), Linear (SaaS), Bellroy (E-commerce), Buck
(3D & Cinematic), It's Nice That (Editorial) and Darkroom (Motion).
Sites that block bots (Aesop, COS, Arket, HAY, Uniqlo) are skipped; the
command prints the HTTP status or robots reason.

To add a site from the app, open `/add`, paste a link and press **Queue it**.
This writes `data/extraction-queue.json`; the gallery shows the link as
"Pending". Extraction never runs in the browser — run the CLI on the machine
that has the repo. On a deployed server the disk is usually read-only, so the
API returns a clear message instead of pretending to save.

## Accounts

Sign-in is an email magic link at `/sign-in`, handled by Supabase Auth through
`/auth/callback`, with cookie refresh in `middleware.ts`. Browsing and studying
templates needs no account. The header shows the signed-in email in a small menu
with brand kit, remixes, API tokens and sign out.

Ownership is enforced twice: client code always writes `user_id = auth.uid()`,
and `0003_auth.sql` makes RLS reject anything else. The HTTP MCP server uses the
service role but filters every query by the token owner.

## MCP server

`mcp/` is a separate package with a stdio server for Claude Code, Codex and
Cursor, and `app/api/mcp` serves the same tools over streamable HTTP on Vercel.
See [mcp/README.md](mcp/README.md) for the exact config blocks and a full example
session.

```bash
cd mcp && npm install && npm run build
claude mcp add remix-studio -- node "$(pwd)/mcp/dist/index.js"
```

stdio needs no token and no database: it reads the catalog and writes to
`~/.remix-studio/mcp-data.json`. The HTTP route needs a token from
`/settings/tokens` and `SUPABASE_SERVICE_ROLE_KEY`.

## Not built yet

- Social login. Email magic link only.
- Real AI upscaling. The 2x file is a Lanczos resize with a light sharpen.
- Payments.
- Multiple brand kits are possible in the data model, but the screens edit one
  kit for now.
- The remix preview uses the template's tokens and section roles, not a pixel
  copy of the original page.

## Live captures and samples

Live records link to their source, carry a one-line credit and keep the
original asset URLs. Images and copy stay the property of the site owner; the
preview video and poster were recorded by this project. Sample records live in
`lib/catalog/*.ts` and use the generated placeholders in `public/templates/`.
The UI labels each kind on the card and on the study page.
