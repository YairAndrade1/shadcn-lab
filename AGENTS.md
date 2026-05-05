<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project Context

This is a small learning repo for Next.js, Tailwind CSS, and shadcn. Extend is
planned but intentionally not installed yet. Before adding Extend code, read
`docs/extend-notes.md` and prefer the official `extend-ai` TypeScript SDK.

## UI Reference

This repo is also the reference implementation for the preferred UI style in
other demos. When a task involves UI, components, dashboards, colors, charts,
settings pages, tables, or layout polish, read `docs/ui-guidelines.md` before
editing.

Preferred style:

- Neutral shadcn/Tailwind base palette.
- Color only for status badges, chart series, KPI signals, and icon highlights.
- shadcn primitives first; compose realistic product patterns from them.
- Recharts v3 for charts.
- Fonts managed through workspace typography presets, using `--font-sans`,
  `--font-heading`, and `--font-mono`.
- Lucide icons for generic actions and real brand assets for app logos.
- Subtle `shadow-sm` card depth, borders, and restrained radius.
- Fixed/collapsible left sidebar and constrained dashboard content.
- No marketing hero sections, decorative gradients, glass effects, heavy
  shadows, one-color palettes, fake charts, or page-level horizontal scroll.
