"use client"

import { useState } from "react"
import { Edit3, Plus, Trash2 } from "lucide-react"

import {
  defaultDraft,
  type PaletteDraft,
  usePaletteManager,
} from "@/components/dashboard-shell"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

function isHexColor(value: string) {
  return /^#[0-9a-f]{6}$/i.test(value)
}

function PaletteForm({
  draft,
  onCancel,
  onChange,
  onSubmit,
  submitLabel,
}: {
  draft: PaletteDraft
  onCancel?: () => void
  onChange: (draft: PaletteDraft) => void
  onSubmit: () => void
  submitLabel: string
}) {
  const { colorFields } = usePaletteManager()

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="palette-name">Name</Label>
        <Input
          id="palette-name"
          value={draft.name}
          onChange={(event) => onChange({ ...draft, name: event.target.value })}
          placeholder="Workspace palette"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {colorFields.map((field) => {
          const value = draft[field.key]

          return (
            <div key={field.key} className="space-y-2">
              <Label htmlFor={`palette-${field.key}`}>{field.label}</Label>
              <div className="flex gap-2">
                {isHexColor(value) ? (
                  <Input
                    aria-label={`${field.label} color picker`}
                    className="h-9 w-11 shrink-0 p-1"
                    type="color"
                    value={value}
                    onChange={(event) =>
                      onChange({ ...draft, [field.key]: event.target.value })
                    }
                  />
                ) : (
                  <span
                    className="h-9 w-11 shrink-0 rounded-md border"
                    style={{ background: value }}
                    aria-hidden="true"
                  />
                )}
                <Input
                  id={`palette-${field.key}`}
                  value={value}
                  onChange={(event) =>
                    onChange({ ...draft, [field.key]: event.target.value })
                  }
                />
              </div>
            </div>
          )
        })}
      </div>

      <div
        className="rounded-lg border p-3"
        style={{
          background: draft.background,
          color: "oklch(0.18 0.012 260)",
        }}
      >
        <div className="rounded-md border p-3" style={{ background: draft.surface }}>
          <div className="mb-3 flex gap-2" aria-hidden="true">
            {[draft.primary, draft.secondary, draft.accent].map((color, index) => (
              <span
                key={`${color}-${index}`}
                className="size-5 rounded-full border"
                style={{ background: color }}
              />
            ))}
          </div>
          <p className="text-sm font-medium">Palette preview</p>
          <p className="text-xs text-muted-foreground">Primary, secondary, accent</p>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="button" onClick={onSubmit}>
          {submitLabel}
        </Button>
      </div>
    </div>
  )
}

function WorkspacePaletteManager() {
  const {
    activePalette,
    createPaletteFromDraft,
    deletePalette,
    draftFromPalette,
    iconColorMode,
    paletteName,
    paletteOptions,
    setIconColorMode,
    setPaletteName,
    updatePaletteFromDraft,
  } = usePaletteManager()
  const [createDraft, setCreateDraft] = useState<PaletteDraft>(defaultDraft)
  const [editingName, setEditingName] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState<PaletteDraft>(defaultDraft)

  function startEditing(name: string) {
    const palette = paletteOptions.find((item) => item.name === name)

    if (!palette) {
      return
    }

    setEditingName(name)
    setEditDraft(draftFromPalette(palette))
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Active palette</CardTitle>
          <CardDescription>Switch the workspace theme and icon color behavior.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 rounded-md border bg-background p-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium">{activePalette.name}</p>
              <div className="mt-2 flex gap-1" aria-hidden="true">
                {activePalette.swatches.map((color, index) => (
                  <span
                    key={`${color}-${index}`}
                    className="size-5 rounded-full border"
                    style={{ background: color }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Label htmlFor="palette-icons">Palette icons</Label>
              <Switch
                id="palette-icons"
                checked={iconColorMode === "palette"}
                onCheckedChange={(checked) =>
                  setIconColorMode(checked ? "palette" : "original")
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="palette-icon size-4" aria-hidden="true" />
              Create palette
            </CardTitle>
            <CardDescription>Add a palette to the workspace theme selector.</CardDescription>
          </CardHeader>
          <CardContent>
            <PaletteForm
              draft={createDraft}
              onChange={setCreateDraft}
              onSubmit={() => {
                createPaletteFromDraft(createDraft)
                setCreateDraft(defaultDraft)
              }}
              submitLabel="Create palette"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Palettes</CardTitle>
            <CardDescription>Edit, activate, or delete workspace palettes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {paletteOptions.map((palette) => (
              <div
                key={palette.name}
                className="flex flex-col gap-3 rounded-md border bg-background p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{palette.name}</p>
                    {palette.name === paletteName && <Badge variant="secondary">Active</Badge>}
                  </div>
                  <div className="mt-2 flex gap-1" aria-hidden="true">
                    {palette.swatches.map((color, index) => (
                      <span
                        key={`${color}-${index}`}
                        className="size-4 rounded-full border"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={palette.name === paletteName ? "secondary" : "outline"}
                    onClick={() => setPaletteName(palette.name)}
                  >
                    Use
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => startEditing(palette.name)}
                  >
                    <Edit3 aria-hidden="true" />
                    Edit
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    disabled={paletteOptions.length <= 1}
                    onClick={() => deletePalette(palette.name)}
                  >
                    <Trash2 aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {editingName && (
        <Card>
          <CardHeader>
            <CardTitle>Edit palette</CardTitle>
            <CardDescription>Update colors for {editingName}.</CardDescription>
          </CardHeader>
          <CardContent>
            <PaletteForm
              draft={editDraft}
              onCancel={() => setEditingName(null)}
              onChange={setEditDraft}
              onSubmit={() => {
                updatePaletteFromDraft(editingName, editDraft)
                setEditingName(null)
              }}
              submitLabel="Save palette"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export { WorkspacePaletteManager }
