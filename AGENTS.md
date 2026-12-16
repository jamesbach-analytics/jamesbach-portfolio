<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Single-page site: all sections live in src/routes/index.tsx with hash anchors; no backend. Why: the brief asks for one deploy-ready page.
- CV PDF lives at public/james-bach-cv.pdf. Why: linked directly by the Download CV button.
- Capability cards use semantic color pairs and decorative Lucide icon compositions, not charts with invented data. Why: adds visual character without implying unsupported results.
- Keep platform icons and category membership in src/platform-icons.ts. Why: tool logos and grouping share a single source of truth.
- Render platform brand SVGs as isolated images with original fills and gradients. Why: preserves brand colors and prevents SVG gradient ID collisions.
- Keep opening artwork decorative, high-priority and dimensioned, with headline text separate from the image. Why: preserves readable copy and avoids layout shifts.
- Keep uploaded self-contained analytics HTML reports as source-controlled documents under public/analytics and link to them in a new tab. Why: preserves the supplied report and its charts without embedding its scripts in the portfolio.
- Initialize GA4 once through the public Google Analytics connector variable and gate loading through src/lib/consent.ts; do not manually send route-change page views. Why: keeps project secrets private, respects analytics choices and avoids duplicate GA4 enhanced-measurement page views.
