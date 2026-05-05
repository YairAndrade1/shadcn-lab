"use client"

import { useState } from "react"
import { Edit3, Plus, Trash2, Type } from "lucide-react"

import {
  defaultFontDraft,
  type FontDraft,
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

function FontSpecimen({ draft }: { draft: FontDraft }) {
  return (
    <div
      className="rounded-lg border bg-background p-3"
      style={{ fontFamily: draft.sans }}
    >
      <p
        className="text-lg font-semibold tracking-normal"
        style={{ fontFamily: draft.heading }}
      >
        Workspace analytics
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Clean typography should make dense dashboards feel easier to scan.
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <div className="rounded-md border p-2">
          <p className="text-xs text-muted-foreground">Metric</p>
          <p className="text-base font-medium">$42,380</p>
        </div>
        <div className="rounded-md border p-2">
          <p className="text-xs text-muted-foreground">Status</p>
          <p className="text-base font-medium">Healthy</p>
        </div>
        <div className="rounded-md border p-2" style={{ fontFamily: draft.mono }}>
          <p className="text-xs text-muted-foreground">Mono</p>
          <p className="text-base font-medium">INV-1038</p>
        </div>
      </div>
    </div>
  )
}

function FontForm({
  draft,
  onCancel,
  onChange,
  onSubmit,
  submitLabel,
}: {
  draft: FontDraft
  onCancel?: () => void
  onChange: (draft: FontDraft) => void
  onSubmit: () => void
  submitLabel: string
}) {
  const { fontFields } = usePaletteManager()

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="font-name">Name</Label>
          <Input
            id="font-name"
            value={draft.name}
            onChange={(event) => onChange({ ...draft, name: event.target.value })}
            placeholder="Workspace typography"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="font-description">Description</Label>
          <Input
            id="font-description"
            value={draft.description}
            onChange={(event) =>
              onChange({ ...draft, description: event.target.value })
            }
            placeholder="Clean product typography"
          />
        </div>
      </div>

      <div className="grid gap-3">
        {fontFields.map((field) => (
          <div key={field.key} className="space-y-2">
            <Label htmlFor={`font-${field.key}`}>{field.label} stack</Label>
            <Input
              id={`font-${field.key}`}
              value={draft[field.key]}
              onChange={(event) =>
                onChange({ ...draft, [field.key]: event.target.value })
              }
            />
          </div>
        ))}
      </div>

      <FontSpecimen draft={draft} />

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

function WorkspaceFontManager() {
  const {
    activeFont,
    createFontFromDraft,
    deleteFont,
    draftFromFont,
    fontName,
    fontOptions,
    setFontName,
    updateFontFromDraft,
  } = usePaletteManager()
  const [createDraft, setCreateDraft] = useState<FontDraft>(defaultFontDraft)
  const [editingName, setEditingName] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState<FontDraft>(defaultFontDraft)

  function startEditing(name: string) {
    const font = fontOptions.find((item) => item.name === name)

    if (!font) {
      return
    }

    setEditingName(name)
    setEditDraft(draftFromFont(font))
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="palette-icon size-4" aria-hidden="true" />
            Active font
          </CardTitle>
          <CardDescription>
            Switch the workspace typography preset and preview the current stack.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 rounded-md border bg-background p-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">{activeFont.name}</p>
                <Badge variant="secondary">Active</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {activeFont.description}
              </p>
            </div>
            <Button type="button" variant="outline" onClick={() => startEditing(activeFont.name)}>
              <Edit3 aria-hidden="true" />
              Edit
            </Button>
          </div>
          <FontSpecimen draft={draftFromFont(activeFont)} />
        </CardContent>
      </Card>

      <section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="palette-icon size-4" aria-hidden="true" />
              Create font preset
            </CardTitle>
            <CardDescription>
              Add a typography preset to the workspace font selector.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FontForm
              draft={createDraft}
              onChange={setCreateDraft}
              onSubmit={() => {
                createFontFromDraft(createDraft)
                setCreateDraft(defaultFontDraft)
              }}
              submitLabel="Create font"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fonts</CardTitle>
            <CardDescription>
              Edit, activate, or delete workspace typography presets.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {fontOptions.map((font) => {
              const draft = draftFromFont(font)

              return (
                <div
                  key={font.name}
                  className="flex flex-col gap-3 rounded-md border bg-background p-3"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{font.name}</p>
                        {font.name === fontName && (
                          <Badge variant="secondary">Active</Badge>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {font.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant={font.name === fontName ? "secondary" : "outline"}
                        onClick={() => setFontName(font.name)}
                      >
                        Use
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => startEditing(font.name)}
                      >
                        <Edit3 aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        disabled={fontOptions.length <= 1}
                        onClick={() => deleteFont(font.name)}
                      >
                        <Trash2 aria-hidden="true" />
                        Delete
                      </Button>
                    </div>
                  </div>
                  <FontSpecimen draft={draft} />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </section>

      {editingName && (
        <Card>
          <CardHeader>
            <CardTitle>Edit font preset</CardTitle>
            <CardDescription>Update typography for {editingName}.</CardDescription>
          </CardHeader>
          <CardContent>
            <FontForm
              draft={editDraft}
              onCancel={() => setEditingName(null)}
              onChange={setEditDraft}
              onSubmit={() => {
                updateFontFromDraft(editingName, editDraft)
                setEditingName(null)
              }}
              submitLabel="Save font"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export { WorkspaceFontManager }
