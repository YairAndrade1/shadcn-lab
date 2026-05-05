import { WorkspacePaletteManager } from "@/components/workspace-palette-manager"

export default function WorkspacePalettesPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-xl border bg-card p-4 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-normal">Palettes</h1>
        <p className="text-sm text-muted-foreground">
          Create, edit, activate, and delete workspace color palettes.
        </p>
      </header>

      <WorkspacePaletteManager />
    </div>
  )
}
