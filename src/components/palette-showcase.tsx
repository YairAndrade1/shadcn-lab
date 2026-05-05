import { Palette } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const swatches = [
  "var(--primary)",
  "var(--secondary)",
  "var(--accent)",
  "var(--signal-success, var(--primary))",
  "var(--signal-warning, var(--primary))",
  "var(--signal-danger, var(--primary))",
  "var(--chart-traffic, var(--primary))",
  "var(--chart-forecast, var(--primary))",
]

function PaletteShowcase() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Palette className="palette-icon size-4" aria-hidden="true" />
          Palette system
        </CardTitle>
        <CardDescription>Core tokens, status colors, chart colors, and icon binding</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {swatches.map((color, index) => (
            <div key={`${color}-${index}`} className="rounded-md border bg-background p-3">
              <div
                className="h-12 rounded-md border"
                style={{ background: color }}
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-medium">Token {index + 1}</p>
              <p className="text-xs text-muted-foreground">{color}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Use the workspace Palettes section to create, edit, delete, and activate
          palettes.
        </p>
      </CardContent>
    </Card>
  )
}

export { PaletteShowcase }
