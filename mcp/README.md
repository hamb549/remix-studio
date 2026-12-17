# Remix Studio MCP server

An MCP server for [Remix Studio](../README.md). It lets Claude Code, Codex,
Cursor or any MCP client study a website, read its remix prompt, save a brand
kit, draft copy and create a remix with a preview link.

- **stdio** for a local client. No token and no database needed. Reads the
  catalog, writes to `~/.remix-studio/mcp-data.json`.
- **HTTP** at `POST /api/mcp` for a deployed app. Needs a personal token and
  `SUPABASE_SERVICE_ROLE_KEY`, and writes to the signed-in user's rows.

## Tools

| Tool | What it does |
| --- | --- |
| `list_templates` | Filter by `category` and `search`. Returns id, name, category, stack, section count, preview video. |
| `get_template` | One full study: colours, fonts, type scale, spacing, radii, buttons, breakpoints, sections with copy, layout, assets, motion, transitions, stack and the generated prompt. |
| `get_section` | One section, by id or 1-based order number. |
| `search_sections` | Finds a word or phrase in copy, fonts, motion, easing, assets, layout or transitions across every template. |
| `get_remix_prompt` | The ready-to-paste prompt. Optional `brand` values fill the placeholders. |
| `create_brand_kit` | Saves a kit. Only `name` is required. |
| `create_remix` | Saves a remix from a template and a kit. Returns `previewUrl`. Optional copy overrides. |
| `list_remixes` | Saved remixes with preview links, newest first. |
| `write_copy` | Drafts `headline`, `subheadline`, `about`, `services` or `all` for one brand and template. |

Every tool returns JSON as text.

## Build

```bash
cd mcp
npm install
npm run build      # writes dist/index.js, bundles the shared tools
node dist/index.js # starts the stdio server
```

The bundle imports the app's own catalog, prompt builder and copywriter, so the
data always matches the app. `@modelcontextprotocol/sdk` stays external and is
installed by `npm install`.

Environment variables for stdio:

| Variable | Default | Meaning |
| --- | --- | --- |
| `REMIX_STUDIO_APP_URL` | `http://localhost:3000` | Base of the preview links the tools return. |
| `REMIX_STUDIO_MCP_DATA` | `~/.remix-studio/mcp-data.json` | Where local kits and remixes are stored. |

## Claude Code

Local stdio, from the repo root:

```bash
claude mcp add remix-studio -- node "$(pwd)/mcp/dist/index.js"
```

With a preview base URL:

```bash
claude mcp add remix-studio \
  -e REMIX_STUDIO_APP_URL=https://your-app.vercel.app \
  -- node "$(pwd)/mcp/dist/index.js"
```

Deployed HTTP server (token from `/settings/tokens`):

```bash
claude mcp add --transport http remix-studio \
  https://your-app.vercel.app/api/mcp \
  --header "Authorization: Bearer rms_your_token"
```

## Codex

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.remix_studio]
command = "node"
args = ["/absolute/path/to/remix-studio/mcp/dist/index.js"]
env = { REMIX_STUDIO_APP_URL = "https://your-app.vercel.app" }
```

## Cursor

Add this to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "remix-studio": {
      "command": "node",
      "args": ["/absolute/path/to/remix-studio/mcp/dist/index.js"],
      "env": {
        "REMIX_STUDIO_APP_URL": "https://your-app.vercel.app"
      }
    }
  }
}
```

Cursor against the deployed HTTP server:

```json
{
  "mcpServers": {
    "remix-studio": {
      "url": "https://your-app.vercel.app/api/mcp",
      "headers": {
        "Authorization": "Bearer rms_your_token"
      }
    }
  }
}
```

## Any other MCP client

- stdio: run `node /absolute/path/to/mcp/dist/index.js`.
- streamable HTTP: `POST https://your-app.vercel.app/api/mcp` with
  `Authorization: Bearer <token>` and `Content-Type: application/json`.
  Stateless: no session id, JSON responses, `GET` returns 405.

## Example session

> Study Aurora and make a remix for my restaurant, Nomi.

1. `list_templates` with `{"category": "Restaurant"}`:

```json
{
  "count": 2,
  "templates": [
    {
      "id": "aurora",
      "name": "Aurora",
      "category": "Restaurant",
      "stack": {
        "framework": "Next.js 15 (App Router)",
        "styling": "Tailwind CSS v4",
        "animation": "Motion One (4.2 kB)",
        "cms": "Sanity (menu and journal entries)",
        "fontSource": "Self-hosted Fraunces + Inter, woff2"
      },
      "sectionCount": 7,
      "previewVideo": "/templates/aurora/preview.mp4"
    }
  ]
}
```

2. `get_template` with `{"id": "aurora"}` returns 7 sections, 6 colour
   tokens, the full type scale and a 12,141-character `prompt`.

3. `create_brand_kit`:

```json
{
  "name": "Nomi",
  "customers": "locals and visitors who book ahead",
  "cta": "Book a table",
  "colors": { "accent": "#1F5C4A" },
  "links": [{ "label": "Menu", "url": "https://nomi.example/menu" }]
}
```

4. `create_remix` with
   `{"templateId": "aurora", "brandKitId": "<kit id>", "device": "phone"}`:

```json
{
  "remix": {
    "id": "991e01e3-ca90-4c6b-beb1-8eb3d469e8c6",
    "templateId": "aurora",
    "templateName": "Aurora",
    "brandName": "Nomi",
    "previewUrl": "https://your-app.vercel.app/remix/991e01e3-ca90-4c6b-beb1-8eb3d469e8c6/preview"
  }
}
```

5. `write_copy` with
   `{"brandKitId": "<kit id>", "templateId": "aurora", "field": "headline"}`
   returns a headline such as `"Come hungry. Stay late."`.

## Notes and limits

- stdio writes are local to the machine that runs the server. They are not
  visible in the app unless you create the remix in the app or use the HTTP
  server.
- The HTTP server needs `SUPABASE_SERVICE_ROLE_KEY` to look tokens up without a
  browser session. Without it the route answers 503 and stdio still works.
- Tokens are stored as SHA-256 hashes. The raw value is shown once in
  `/settings/tokens`. Revoke a token there and the HTTP server stops accepting it.
- The tools do not upload images or call a model. Copy is the app's
  deterministic local generator.
