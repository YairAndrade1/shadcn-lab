# UI Guidelines

This repo is a reference library for clean internal product UI built with
Next.js, Tailwind CSS, shadcn components, Recharts, and Lucide icons.

Use it as the first place to look when another demo starts to feel visually
messy, too colorful, too flat, or too "AI generated". The goal is not to copy
screens exactly. The goal is to copy the system: neutral surfaces, restrained
layout, shadcn primitives, useful color, subtle depth, and real dashboard
patterns.

## What To Copy

- Neutral base palette with color reserved for meaning.
- shadcn primitives for controls, surfaces, dialogs, menus, tables, tabs, and
  forms.
- Recharts for chart rendering, always wrapped in responsive containers.
- Lucide icons for generic UI actions.
- Real brand assets for popular app icons. Do not redraw brand logos with
  Lucide or handmade SVG approximations.
- Font presets that change `--font-sans`, `--font-heading`, and `--font-mono`
  without importing random external fonts.
- Subtle `shadow-sm` outer cards with a consistent border and radius.
- Fixed sidebar plus constrained main content.
- Dense but readable dashboard layouts with real tables, filters, charts, and
  settings sections.

## Reference Files

- App shell and palette tokens:
  `src/components/dashboard-shell.tsx`
- Global Tailwind and shadcn tokens:
  `src/app/globals.css`
- Base card style and shadow:
  `src/components/ui/card.tsx`
- Dashboard layout and settings example:
  `src/app/page.tsx`
- Recharts patterns:
  `src/components/dashboard-charts.tsx`
  `src/components/charts-showcase.tsx`
- Tables and filters:
  `src/components/dashboard-tables.tsx`
  `src/components/ui/data-table.tsx`
- Component catalog:
  `src/components/component-catalog.ts`
  `src/components/component-demo.tsx`
- Palette management UI:
  `src/components/workspace-palette-manager.tsx`
- Font management UI:
  `src/components/workspace-font-manager.tsx`
- Brand app icon treatment:
  `src/components/connected-apps-card.tsx`

## Palette Rules

The preferred visual direction is a neutral interface with selective color.
Backgrounds, borders, inputs, cards, and main accents should stay neutral.
Charts, badges, status states, and icon highlights can use vivid color.

Use these as the baseline neutral tokens:

```css
--background: oklch(0.985 0 0);
--foreground: oklch(0.145 0 0);
--card: oklch(1 0 0);
--card-foreground: oklch(0.145 0 0);
--primary: oklch(0.205 0 0);
--primary-foreground: oklch(0.985 0 0);
--secondary: oklch(0.97 0 0);
--muted: oklch(0.97 0 0);
--muted-foreground: oklch(0.556 0 0);
--accent: oklch(0.97 0 0);
--border: oklch(0.922 0 0);
--input: oklch(0.922 0 0);
--ring: oklch(0.708 0 0);
```

Then add color through semantic tokens:

```css
--signal-info: oklch(0.52 0.18 255);
--signal-success: oklch(0.58 0.15 150);
--signal-warning: oklch(0.68 0.15 76);
--signal-danger: oklch(0.55 0.18 25);
--chart-traffic: oklch(0.54 0.18 255);
--chart-channel-1: oklch(0.58 0.15 150);
--chart-channel-2: oklch(0.54 0.18 255);
--chart-channel-3: oklch(0.7 0.16 76);
--chart-channel-4: oklch(0.56 0.18 25);
```

Guidelines:

- Do not tint every surface. Keep panels white or near white.
- Do not make the whole UI blue, purple, beige, orange, or dark slate.
- Use color where it helps scanning: status badges, KPI deltas, chart series,
  selected states, and signal icons.
- Prefer OKLCH tokens and CSS variables so palettes can be swapped.
- Keep brand icons in their original colors by default. Add a palette-bound
  option only as an explicit user control.

## Shadow And Depth

The preferred card treatment is the shadcn-style outer card:

```tsx
<Card className="rounded-xl border bg-card shadow-sm" />
```

In this repo the base card already applies:

```txt
rounded-xl border bg-card shadow-sm
```

Rules:

- Use the same `Card` treatment for outer dashboard cards, component headers,
  forms, settings panels, and chart containers.
- Avoid dramatic shadows, colored glows, glass effects, and floating panels.
- Do not stack custom shadow classes on nested cards.
- Use cards for real repeated items, modals, tables, charts, forms, and framed
  tools. Do not wrap every page section in extra nested cards.

## Typography Rules

Typography should support dense product UI. It should not become the visual
concept by itself.

- Prefer the existing Geist font for the default product look.
- Manage fonts through presets in `src/components/workspace-font-manager.tsx`.
- Apply fonts through `--font-sans`, `--font-heading`, and `--font-mono`.
- Use system/local stacks for demos unless the project already has an approved
  brand font.
- Keep headings calm: no serif display shortcuts, no dramatic letter spacing,
  and no oversized type inside dashboards.
- Use mono only for code, IDs, invoice numbers, and technical values.
- Preview body, heading, metric, status, and mono examples before accepting a
  font preset.

## Layout Rules

Use calm, predictable product layout.

- Sidebar: fixed left sidebar, 16rem expanded, 4.5rem collapsed.
- Main content: `p-4 sm:p-6`, constrained to about `80rem`.
- Grid columns: always use `minmax(0,1fr)` when content can shrink.
- Sections: `gap-4` or `gap-5`, not oversized spacing.
- Cards: use `min-w-0` inside grids so charts and tables do not force
  horizontal scroll.
- Tables: allow local horizontal scroll inside the table wrapper instead of
  creating page-level horizontal scroll.
- After layout changes, check both expanded and collapsed sidebar states.

Good grid example:

```tsx
<section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
  <Card className="min-w-0" />
  <Card className="min-w-0" />
</section>
```

## Component Rules

Use shadcn primitives first.

- Buttons: shadcn `Button`; use Lucide icons for actions.
- Forms: `Label`, `Input`, `InputGroup`, `Select`, `NativeSelect`,
  `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Textarea`.
- Feedback: use `Sonner`, not deprecated Toast.
- Tables: shadcn `Table`; use TanStack Table only for data-table behavior.
- Dialogs and panels: `Dialog`, `AlertDialog`, `Popover`, `Sheet`, `Drawer`.
- Navigation: `Tabs`, `Breadcrumb`, `NavigationMenu`, `Menubar`,
  `DropdownMenu`.
- Loading: `Skeleton`, `Spinner`, `Progress` only when each one represents a
  distinct state. Do not put a progress bar under a slider.
- Typography presets: use the Fonts workspace section instead of hardcoding
  font stacks in individual components.

Use composed components for real patterns:

- Settings section = `Card` + `Label` + inputs + switches + badges.
- Filter table = `Card` + `Input` + `Select` + `Button` + `Table`.
- KPI card = `Card` + icon + semantic badge + tiny Recharts area chart.
- Upload area = `Card` + `Label` + plain hidden file input.

The catalog uses "composed" to mean a pattern built from primitives.

## Chart Rules

Use Recharts for charts. This repo uses Recharts v3.

Preferred chart practices:

- Wrap charts in `ResponsiveContainer`.
- Put all chart colors behind CSS variables.
- Use muted axes and grid lines.
- Keep chart margins tight.
- Use tooltips with shadcn tokens:

```ts
const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  color: "var(--popover-foreground)",
}
```

Good chart types to reuse:

- Area chart for trend and volume.
- Line chart for time series.
- Bar chart for comparison.
- Horizontal bar chart for ranking.
- Composed chart for actuals, target, and forecast together.
- Pie, radar, and radial charts only when they explain something real.

Avoid fake decorative charts. Every chart should have a clear label, data shape,
and reason to exist.

## Copy And Density

This UI should feel like a working product, not a marketing page.

- Use short section titles: Profile, Theme, Security, Reports.
- Use descriptions to clarify behavior, not to sell the product.
- Avoid hero sections inside the dashboard.
- Avoid eyebrow labels, gradient text, decorative prose, and oversized
  headlines.
- Prefer compact labels and readable body text.
- Keep dense settings and tables organized with cards and clear spacing.

## Verification Checklist

Before calling a UI task done:

- `npm run lint`
- `npm run build`
- Open the app in the browser.
- Check expanded and collapsed sidebar.
- Check that there is no page-level horizontal scrollbar.
- Check the settings and dashboard surfaces at desktop width.
- Check the Fonts workspace page if typography behavior changed.
- Verify chart canvases/SVGs are not blank.
- Verify table overflow is local to the table, not the whole page.
- Make sure status badges, chart series, and icons still have color.
- Remove duplicate indicators, such as slider plus progress bar for the same
  value.

## Agent Prompt For Other Projects

Use this when another coding agent needs to make a demo match this style:

```txt
Use /Users/yair/Documents/New project 4 as the UI reference. Match its neutral
shadcn/Tailwind dashboard style: neutral backgrounds and borders, subtle
shadow-sm cards, fixed left sidebar, constrained main content, Recharts v3
charts with CSS variable colors, Lucide action icons, real brand logos, and
color only for status badges, chart series, KPI signals, and icon highlights.
Before implementing, inspect docs/ui-guidelines.md, src/app/page.tsx,
src/components/dashboard-shell.tsx, src/components/ui/card.tsx,
src/components/dashboard-charts.tsx, and src/components/dashboard-tables.tsx.
Avoid marketing heroes, gradients, heavy shadows, glass effects, one-color
palettes, fake decorative charts, and page-level horizontal scroll.
```
