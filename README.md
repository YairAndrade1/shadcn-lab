# Extend Lab

Proyecto dummy para aprender Next.js, Tailwind CSS y shadcn antes de conectar
Extend.

This repo is also a UI reference/demo library for clean internal product
interfaces. Use it as the visual baseline for other demos that use shadcn,
Tailwind CSS, Recharts, and Lucide.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- shadcn con Radix UI
- Recharts para visualizaciones
- Lucide React para iconos

## UI Reference

The main design guide is [docs/ui-guidelines.md](docs/ui-guidelines.md).

Use this repo when another demo needs:

- A neutral, professional palette with color reserved for status, charts, and
  icons.
- shadcn components that feel consistent across forms, cards, tables, dialogs,
  tabs, settings, and dashboards.
- Recharts examples for area, line, bar, composed, pie, radar, and radial
  charts.
- Font presets that can be selected, created, edited, and deleted like color
  palettes.
- Subtle shadcn-style shadows and card depth.
- A fixed/collapsible sidebar layout without horizontal scroll.
- Clear examples of primitive components and composed patterns.

Key files to inspect:

- `src/app/page.tsx`
- `src/components/dashboard-shell.tsx`
- `src/components/ui/card.tsx`
- `src/components/dashboard-charts.tsx`
- `src/components/dashboard-tables.tsx`
- `src/components/component-catalog.ts`
- `src/components/component-demo.tsx`
- `src/components/workspace-palette-manager.tsx`
- `src/components/workspace-font-manager.tsx`

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

## Extend

Extend todavia no esta instalado. El repo solo incluye una UI mock para explorar
documentos, esquemas y runs sin API keys ni requests reales.

Notas de la documentacion leida: [docs/extend-notes.md](docs/extend-notes.md).

## Nextjs

Antes de escribir alguna linea de codigo debes revisar la documentación que se encuentra en (/node_modules/next/dist/docs)
