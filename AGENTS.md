<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Design system

This project has a dedicated design toolchain installed under `.claude/`. **Use it** whenever you touch UI:

- **Brand DNA & principles**: `.claude/context/design-principles.md` (Androy identity, gold-on-black discipline, motion rules).
- **Style tokens**: `.claude/context/style-guide.md` (colors, typography, spacing, component patterns).
- **Skill `frontend-design`** (`.claude/skills/frontend-design/`) — official Anthropic skill for distinctive, non-generic UI. Invoked automatically when building or styling any web component, page, or layout.
- **Subagent `design-review`** (`.claude/agents/design-review.md`) — elite reviewer (Stripe / Airbnb / Linear standards, adapted to Anjombakilala). Invoke via `Task` with `subagent_type: "design-review"` or the `/design-review` slash command.
- **Slash command `/design-review`** (`.claude/commands/design-review.md`) — runs a full review of the pending diff against the brand principles.

# MCP servers (`.mcp.json`)

Three servers are wired up at the project level:

- **`shadcn`** — browse / install components from the shadcn registry (style `radix-nova`, see `components.json`).
- **`chrome-devtools`** — live preview, screenshots, responsive testing, computed styles, performance traces.
- **`playwright`** — full browser automation for the `design-review` subagent.

Use these rather than improvising with screenshots or manual curl. When starting a design iteration, spin up `npm run dev` in the background and drive the browser through the MCP.

# Design rules of engagement

1. **Never** hard-code colors outside the palette documented in `.claude/context/style-guide.md`. Prefer CSS variables; if they don't exist yet, add them to `src/app/globals.css` first.
2. The Anjombakilala gold `#C9A84C` is an **accent**, not a surface. Keep it under 8 % of any screen.
3. Before proposing a new component, check `src/components/ui/` and the shadcn MCP registry. Reuse over reinvention.
4. Every UI change ends with a `/design-review` pass (or a `design-review` subagent invocation) before marking done.
5. Respect `prefers-reduced-motion` on all non-essential animations.
