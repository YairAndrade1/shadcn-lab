import { WorkspaceFontManager } from "@/components/workspace-font-manager"

export default function WorkspaceFontsPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-xl border bg-card p-4 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-normal">Fonts</h1>
        <p className="text-sm text-muted-foreground">
          Create, edit, activate, and delete workspace typography presets.
        </p>
      </header>

      <WorkspaceFontManager />
    </div>
  )
}
