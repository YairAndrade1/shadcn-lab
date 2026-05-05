"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useContext,
  useState,
} from "react"
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Component,
  FolderKanban,
  LayoutDashboard,
  Palette,
  Settings,
  Type,
  type LucideIcon,
} from "lucide-react"

import { componentEntries } from "@/components/component-catalog"
import {
  IconColorModeContext,
  type IconColorMode,
} from "@/components/icon-color-mode"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const mainNavItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Palettes", href: "/workspace/palettes", icon: Palette },
  { label: "Fonts", href: "/workspace/fonts", icon: Type },
  { label: "Components", href: "/components", icon: FolderKanban },
]

const componentNavItems = componentEntries.map((entry) => ({
  href: `/components/${entry.slug}`,
  icon: Component,
  label: entry.title,
}))

type PaletteOption = {
  name: string
  swatches: string[]
  vars: CSSProperties & Record<`--${string}`, string>
}

type PaletteDraft = {
  name: string
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
}

type FontOption = {
  name: string
  description: string
  vars: CSSProperties & Record<`--${string}`, string>
}

type FontDraft = {
  name: string
  description: string
  sans: string
  heading: string
  mono: string
}

type PaletteManagerContextValue = {
  activePalette: PaletteOption
  activeFont: FontOption
  colorFields: typeof colorFields
  createPaletteFromDraft: (draft: PaletteDraft) => void
  deletePalette: (name: string) => void
  draftFromPalette: (palette: PaletteOption) => PaletteDraft
  createFontFromDraft: (draft: FontDraft) => void
  deleteFont: (name: string) => void
  draftFromFont: (font: FontOption) => FontDraft
  fontFields: typeof fontFields
  fontName: string
  fontOptions: FontOption[]
  iconColorMode: IconColorMode
  paletteOptions: PaletteOption[]
  paletteName: string
  setFontName: (name: string) => void
  setIconColorMode: (mode: IconColorMode) => void
  setPaletteName: (name: string) => void
  updateFontFromDraft: (name: string, draft: FontDraft) => void
  updatePaletteFromDraft: (name: string, draft: PaletteDraft) => void
}

const palettes: PaletteOption[] = [
  {
    name: "Neutral",
    swatches: ["oklch(0.205 0 0)", "oklch(0.54 0.18 255)", "oklch(0.58 0.15 150)"],
    vars: {
      "--background": "oklch(0.985 0 0)",
      "--foreground": "oklch(0.145 0 0)",
      "--card": "oklch(1 0 0)",
      "--card-foreground": "oklch(0.145 0 0)",
      "--popover": "oklch(1 0 0)",
      "--popover-foreground": "oklch(0.145 0 0)",
      "--primary": "oklch(0.205 0 0)",
      "--primary-foreground": "oklch(0.985 0 0)",
      "--secondary": "oklch(0.97 0 0)",
      "--secondary-foreground": "oklch(0.205 0 0)",
      "--muted": "oklch(0.97 0 0)",
      "--muted-foreground": "oklch(0.556 0 0)",
      "--accent": "oklch(0.97 0 0)",
      "--accent-foreground": "oklch(0.205 0 0)",
      "--border": "oklch(0.922 0 0)",
      "--input": "oklch(0.922 0 0)",
      "--ring": "oklch(0.708 0 0)",
      "--icon-color": "oklch(0.54 0.18 255)",
      "--signal-info": "oklch(0.52 0.18 255)",
      "--signal-info-bg": "oklch(0.95 0.04 255)",
      "--signal-info-border": "oklch(0.82 0.09 255)",
      "--signal-success": "oklch(0.58 0.15 150)",
      "--signal-success-bg": "oklch(0.97 0.04 150)",
      "--signal-success-border": "oklch(0.86 0.08 150)",
      "--signal-warning": "oklch(0.68 0.15 76)",
      "--signal-warning-bg": "oklch(0.98 0.055 76)",
      "--signal-warning-border": "oklch(0.89 0.09 76)",
      "--signal-danger": "oklch(0.55 0.18 25)",
      "--signal-danger-bg": "oklch(0.96 0.045 25)",
      "--signal-danger-border": "oklch(0.84 0.09 25)",
      "--chart-revenue": "oklch(0.7 0.16 76)",
      "--chart-traffic": "oklch(0.54 0.18 255)",
      "--chart-channel-1": "oklch(0.58 0.15 150)",
      "--chart-channel-2": "oklch(0.54 0.18 255)",
      "--chart-channel-3": "oklch(0.7 0.16 76)",
      "--chart-channel-4": "oklch(0.56 0.18 25)",
      "--chart-forecast": "oklch(0.56 0.18 305)",
      "--chart-target": "oklch(0.38 0 0)",
    },
  },
  {
    name: "Vivid Signal",
    swatches: [
      "oklch(0.205 0 0)",
      "oklch(0.55 0.22 255)",
      "oklch(0.62 0.2 145)",
    ],
    vars: {
      "--background": "oklch(0.985 0.004 250)",
      "--foreground": "oklch(0.145 0.004 250)",
      "--card": "oklch(1 0.002 250)",
      "--card-foreground": "oklch(0.145 0.004 250)",
      "--popover": "oklch(1 0.002 250)",
      "--popover-foreground": "oklch(0.145 0.004 250)",
      "--primary": "oklch(0.245 0.012 250)",
      "--primary-foreground": "oklch(0.985 0.004 250)",
      "--secondary": "oklch(0.965 0.006 250)",
      "--secondary-foreground": "oklch(0.205 0.008 250)",
      "--muted": "oklch(0.96 0.006 250)",
      "--muted-foreground": "oklch(0.48 0.02 250)",
      "--accent": "oklch(0.94 0.018 250)",
      "--accent-foreground": "oklch(0.24 0.022 250)",
      "--border": "oklch(0.9 0.01 250)",
      "--input": "oklch(0.9 0.01 250)",
      "--ring": "oklch(0.55 0.18 255)",
      "--signal-info": "oklch(0.52 0.22 255)",
      "--signal-info-bg": "oklch(0.94 0.06 255)",
      "--signal-info-border": "oklch(0.78 0.13 255)",
      "--signal-success": "oklch(0.5 0.18 150)",
      "--signal-success-bg": "oklch(0.94 0.075 150)",
      "--signal-success-border": "oklch(0.78 0.13 150)",
      "--signal-warning": "oklch(0.6 0.19 68)",
      "--signal-warning-bg": "oklch(0.95 0.085 68)",
      "--signal-warning-border": "oklch(0.8 0.14 68)",
      "--signal-danger": "oklch(0.55 0.22 25)",
      "--signal-danger-bg": "oklch(0.95 0.065 25)",
      "--signal-danger-border": "oklch(0.8 0.13 25)",
      "--chart-revenue": "oklch(0.63 0.21 68)",
      "--chart-traffic": "oklch(0.54 0.22 255)",
      "--chart-channel-1": "oklch(0.52 0.18 150)",
      "--chart-channel-2": "oklch(0.54 0.22 255)",
      "--chart-channel-3": "oklch(0.64 0.2 68)",
      "--chart-channel-4": "oklch(0.57 0.22 25)",
      "--chart-forecast": "oklch(0.58 0.2 305)",
      "--chart-target": "oklch(0.42 0.035 250)",
    },
  },
  {
    name: "Graphite",
    swatches: ["oklch(0.27 0.01 270)", "oklch(0.95 0.004 270)", "oklch(1 0 0)"],
    vars: {
      "--background": "oklch(0.973 0.004 270)",
      "--foreground": "oklch(0.18 0.01 270)",
      "--card": "oklch(1 0 0)",
      "--card-foreground": "oklch(0.18 0.01 270)",
      "--popover": "oklch(1 0 0)",
      "--popover-foreground": "oklch(0.18 0.01 270)",
      "--primary": "oklch(0.32 0.025 270)",
      "--primary-foreground": "oklch(0.985 0.002 270)",
      "--secondary": "oklch(0.94 0.006 270)",
      "--secondary-foreground": "oklch(0.24 0.014 270)",
      "--muted": "oklch(0.94 0.006 270)",
      "--muted-foreground": "oklch(0.48 0.015 270)",
      "--accent": "oklch(0.92 0.01 270)",
      "--accent-foreground": "oklch(0.22 0.014 270)",
      "--border": "oklch(0.88 0.008 270)",
      "--input": "oklch(0.88 0.008 270)",
      "--ring": "oklch(0.58 0.03 270)",
    },
  },
  {
    name: "Forest",
    swatches: ["oklch(0.43 0.09 155)", "oklch(0.94 0.03 145)", "oklch(0.99 0.008 145)"],
    vars: {
      "--background": "oklch(0.975 0.012 145)",
      "--foreground": "oklch(0.19 0.025 155)",
      "--card": "oklch(0.995 0.006 145)",
      "--card-foreground": "oklch(0.19 0.025 155)",
      "--popover": "oklch(0.995 0.006 145)",
      "--popover-foreground": "oklch(0.19 0.025 155)",
      "--primary": "oklch(0.43 0.09 155)",
      "--primary-foreground": "oklch(0.99 0.006 145)",
      "--secondary": "oklch(0.935 0.03 145)",
      "--secondary-foreground": "oklch(0.27 0.05 155)",
      "--muted": "oklch(0.94 0.025 145)",
      "--muted-foreground": "oklch(0.46 0.04 155)",
      "--accent": "oklch(0.9 0.045 145)",
      "--accent-foreground": "oklch(0.25 0.055 155)",
      "--border": "oklch(0.86 0.025 145)",
      "--input": "oklch(0.86 0.025 145)",
      "--ring": "oklch(0.55 0.08 155)",
    },
  },
  {
    name: "Copper",
    swatches: ["oklch(0.49 0.105 55)", "oklch(0.94 0.035 70)", "oklch(0.995 0.006 70)"],
    vars: {
      "--background": "oklch(0.977 0.014 70)",
      "--foreground": "oklch(0.22 0.03 55)",
      "--card": "oklch(0.995 0.006 70)",
      "--card-foreground": "oklch(0.22 0.03 55)",
      "--popover": "oklch(0.995 0.006 70)",
      "--popover-foreground": "oklch(0.22 0.03 55)",
      "--primary": "oklch(0.49 0.105 55)",
      "--primary-foreground": "oklch(0.99 0.006 70)",
      "--secondary": "oklch(0.935 0.035 70)",
      "--secondary-foreground": "oklch(0.3 0.055 55)",
      "--muted": "oklch(0.94 0.028 70)",
      "--muted-foreground": "oklch(0.48 0.04 55)",
      "--accent": "oklch(0.9 0.055 65)",
      "--accent-foreground": "oklch(0.29 0.06 55)",
      "--border": "oklch(0.86 0.028 70)",
      "--input": "oklch(0.86 0.028 70)",
      "--ring": "oklch(0.58 0.09 55)",
    },
  },
]

function createPalette(draft: PaletteDraft): PaletteOption {
  return {
    name: draft.name,
    swatches: [draft.primary, draft.secondary, draft.accent],
    vars: {
      "--background": draft.background,
      "--foreground": "oklch(0.18 0.012 260)",
      "--card": draft.surface,
      "--card-foreground": "oklch(0.18 0.012 260)",
      "--popover": draft.surface,
      "--popover-foreground": "oklch(0.18 0.012 260)",
      "--primary": draft.primary,
      "--primary-foreground": "white",
      "--secondary": draft.secondary,
      "--secondary-foreground": "oklch(0.22 0.02 260)",
      "--muted": draft.secondary,
      "--muted-foreground": "oklch(0.48 0.018 260)",
      "--accent": draft.accent,
      "--accent-foreground": "oklch(0.22 0.02 260)",
      "--border": `color-mix(in oklch, ${draft.primary} 16%, oklch(0.9 0 0))`,
      "--input": `color-mix(in oklch, ${draft.primary} 16%, oklch(0.9 0 0))`,
      "--ring": draft.primary,
    },
  }
}

const defaultDraft: PaletteDraft = {
  name: "",
  primary: "#3f3f46",
  secondary: "#f4f4f5",
  accent: "#e4e4e7",
  background: "#fafafa",
  surface: "#ffffff",
}

const colorFields: Array<{
  key: keyof Omit<PaletteDraft, "name">
  label: string
}> = [
  { key: "primary", label: "Primary" },
  { key: "secondary", label: "Secondary" },
  { key: "accent", label: "Accent" },
  { key: "background", label: "Background" },
  { key: "surface", label: "Surface" },
]

const fontStack = {
  geistMono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  geistSans: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  rounded: "ui-rounded, var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  system: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
} as const

const fonts: FontOption[] = [
  {
    name: "Geist Product",
    description: "Default clean product typography used across this workspace.",
    vars: {
      "--font-sans": fontStack.geistSans,
      "--font-heading": fontStack.geistSans,
      "--font-mono": fontStack.geistMono,
    },
  },
  {
    name: "System Neutral",
    description: "Native platform stack for dense internal tools.",
    vars: {
      "--font-sans": fontStack.system,
      "--font-heading": fontStack.system,
      "--font-mono": fontStack.mono,
    },
  },
  {
    name: "Rounded Product",
    description: "Softer UI stack for demos that need a friendlier voice.",
    vars: {
      "--font-sans": fontStack.rounded,
      "--font-heading": fontStack.rounded,
      "--font-mono": fontStack.geistMono,
    },
  },
  {
    name: "Mono Detail",
    description: "Geist interface text paired with mono values and code-heavy data.",
    vars: {
      "--font-sans": fontStack.geistSans,
      "--font-heading": fontStack.geistSans,
      "--font-mono": fontStack.geistMono,
    },
  },
]

function createFont(draft: FontDraft): FontOption {
  return {
    name: draft.name,
    description: draft.description,
    vars: {
      "--font-sans": draft.sans,
      "--font-heading": draft.heading,
      "--font-mono": draft.mono,
    },
  }
}

const defaultFontDraft: FontDraft = {
  name: "",
  description: "Custom workspace typography preset.",
  sans: fontStack.geistSans,
  heading: fontStack.geistSans,
  mono: fontStack.geistMono,
}

const fontFields: Array<{
  key: keyof Omit<FontDraft, "description" | "name">
  label: string
}> = [
  { key: "sans", label: "Body" },
  { key: "heading", label: "Headings" },
  { key: "mono", label: "Mono" },
]

const PaletteManagerContext = createContext<PaletteManagerContextValue | null>(null)

function usePaletteManager() {
  const context = useContext(PaletteManagerContext)

  if (!context) {
    throw new Error("usePaletteManager must be used within DashboardShell.")
  }

  return context
}

function draftFromPalette(palette: PaletteOption): PaletteDraft {
  return {
    accent: String(palette.vars["--accent"] ?? "#e4e4e7"),
    background: String(palette.vars["--background"] ?? "#fafafa"),
    name: palette.name,
    primary: String(palette.vars["--primary"] ?? "#3f3f46"),
    secondary: String(palette.vars["--secondary"] ?? "#f4f4f5"),
    surface: String(palette.vars["--card"] ?? "#ffffff"),
  }
}

function draftFromFont(font: FontOption): FontDraft {
  return {
    description: font.description,
    heading: String(font.vars["--font-heading"] ?? fontStack.geistSans),
    mono: String(font.vars["--font-mono"] ?? fontStack.geistMono),
    name: font.name,
    sans: String(font.vars["--font-sans"] ?? fontStack.geistSans),
  }
}

function SidebarItem({
  active,
  collapsed,
  href,
  icon: Icon,
  label,
}: {
  active: boolean
  collapsed: boolean
  href: string
  icon: LucideIcon
  label: string
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-9 items-center gap-3 rounded-md px-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        active && "bg-muted text-foreground",
        collapsed && "justify-center px-0"
      )}
      title={collapsed ? label : undefined}
    >
      <Icon className="palette-icon size-4 shrink-0" aria-hidden="true" />
      <span className={cn("truncate", collapsed && "sr-only")}>{label}</span>
    </Link>
  )
}

function SidebarSection({
  children,
  collapsed,
  defaultOpen = true,
  title,
}: {
  children: ReactNode
  collapsed: boolean
  defaultOpen?: boolean
  title: string
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="min-w-0 space-y-1">
      {collapsed ? (
        <div className="mx-auto my-2 h-px w-7 bg-border" aria-hidden="true" />
      ) : (
        <button
          type="button"
          className="flex h-7 w-full items-center justify-between rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span>{title}</span>
          <ChevronDown
            className={cn(
              "palette-icon size-3.5 transition-transform",
              !open && "-rotate-90"
            )}
            aria-hidden="true"
          />
        </button>
      )}
      {open && children}
    </div>
  )
}

function SidebarAccountFooter({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="border-t p-3">
      <div
        className={cn(
          "flex items-center gap-2",
          collapsed && "flex-col justify-center"
        )}
      >
        <Avatar size="sm">
          <AvatarFallback>YA</AvatarFallback>
        </Avatar>
        <div className={cn("min-w-0 flex-1", collapsed && "sr-only")}>
          <p className="truncate text-sm font-medium">Yair</p>
          <p className="truncate text-xs text-muted-foreground">Workspace admin</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Open workspace settings"
            >
              <Settings className="palette-icon" aria-hidden="true" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Workspace settings</DialogTitle>
              <DialogDescription>
                Generic account and workspace preferences for this demo.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="workspace-display-name">Display name</Label>
                  <Input id="workspace-display-name" defaultValue="Yair" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workspace-role">Role</Label>
                  <Input id="workspace-role" defaultValue="Workspace admin" />
                </div>
              </div>

              <div className="grid gap-3">
                <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                  <div>
                    <Label htmlFor="setting-email-summary">Email summaries</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive a weekly dashboard digest.
                    </p>
                  </div>
                  <Switch id="setting-email-summary" defaultChecked />
                </div>
                <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                  <div>
                    <Label htmlFor="setting-compact-nav">Compact navigation</Label>
                    <p className="text-sm text-muted-foreground">
                      Keep sidebar groups tighter in dense workspaces.
                    </p>
                  </div>
                  <Switch id="setting-compact-nav" />
                </div>
                <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                  <div>
                    <Label htmlFor="setting-security-alerts">Security alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Notify admins about access changes.
                    </p>
                  </div>
                  <Switch id="setting-security-alerts" defaultChecked />
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline">
                Cancel
              </Button>
              <Button type="button">Save settings</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)
  const [paletteName, setPaletteName] = useState("Vivid Signal")
  const [fontName, setFontName] = useState("Geist Product")
  const [iconColorMode, setIconColorMode] = useState<IconColorMode>("original")
  const [paletteOptions, setPaletteOptions] = useState<PaletteOption[]>(palettes)
  const [fontOptions, setFontOptions] = useState<FontOption[]>(fonts)
  const ToggleIcon = collapsed ? ChevronRight : ChevronLeft
  const activePalette =
    paletteOptions.find((palette) => palette.name === paletteName) ?? palettes[0]
  const activeFont = fontOptions.find((font) => font.name === fontName) ?? fonts[0]
  const pathname = usePathname()

  function isActivePath(href: string) {
    if (href === "/") {
      return pathname === href
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  function getUniquePaletteName(requestedName: string, currentName?: string) {
    const trimmedName = requestedName.trim() || `Custom ${paletteOptions.length + 1}`
    const existingNames = new Set(
      paletteOptions
        .map((palette) => palette.name)
        .filter((name) => name !== currentName)
    )

    if (!existingNames.has(trimmedName)) {
      return trimmedName
    }

    let index = 2
    let nextName = `${trimmedName} ${index}`

    while (existingNames.has(nextName)) {
      index += 1
      nextName = `${trimmedName} ${index}`
    }

    return nextName
  }

  function getUniqueFontName(requestedName: string, currentName?: string) {
    const trimmedName = requestedName.trim() || `Custom ${fontOptions.length + 1}`
    const existingNames = new Set(
      fontOptions
        .map((font) => font.name)
        .filter((name) => name !== currentName)
    )

    if (!existingNames.has(trimmedName)) {
      return trimmedName
    }

    let index = 2
    let nextName = `${trimmedName} ${index}`

    while (existingNames.has(nextName)) {
      index += 1
      nextName = `${trimmedName} ${index}`
    }

    return nextName
  }

  function createPaletteFromDraft(draft: PaletteDraft) {
    const trimmedName = draft.name.trim() || `Custom ${paletteOptions.length + 1}`
    const name = getUniquePaletteName(trimmedName)
    const nextPalette = createPalette({ ...draft, name })

    setPaletteOptions((current) => [...current, nextPalette])
    setPaletteName(nextPalette.name)
  }

  function updatePaletteFromDraft(currentName: string, draft: PaletteDraft) {
    const name = getUniquePaletteName(draft.name, currentName)
    const nextPalette = createPalette({ ...draft, name })

    setPaletteOptions((current) =>
      current.map((palette) => (palette.name === currentName ? nextPalette : palette))
    )
    setPaletteName((current) => (current === currentName ? nextPalette.name : current))
  }

  function deletePalette(name: string) {
    setPaletteOptions((current) => {
      if (current.length <= 1) {
        return current
      }

      const next = current.filter((palette) => palette.name !== name)

      if (paletteName === name) {
        setPaletteName(next[0]?.name ?? palettes[0].name)
      }

      return next
    })
  }

  function createFontFromDraft(draft: FontDraft) {
    const trimmedName = draft.name.trim() || `Custom ${fontOptions.length + 1}`
    const name = getUniqueFontName(trimmedName)
    const nextFont = createFont({ ...draft, name })

    setFontOptions((current) => [...current, nextFont])
    setFontName(nextFont.name)
  }

  function updateFontFromDraft(currentName: string, draft: FontDraft) {
    const name = getUniqueFontName(draft.name, currentName)
    const nextFont = createFont({ ...draft, name })

    setFontOptions((current) =>
      current.map((font) => (font.name === currentName ? nextFont : font))
    )
    setFontName((current) => (current === currentName ? nextFont.name : current))
  }

  function deleteFont(name: string) {
    setFontOptions((current) => {
      if (current.length <= 1) {
        return current
      }

      const next = current.filter((font) => font.name !== name)

      if (fontName === name) {
        setFontName(next[0]?.name ?? fonts[0].name)
      }

      return next
    })
  }

  const paletteManagerValue: PaletteManagerContextValue = {
    activePalette,
    activeFont,
    colorFields,
    createFontFromDraft,
    createPaletteFromDraft,
    deleteFont,
    deletePalette,
    draftFromFont,
    draftFromPalette,
    fontFields,
    fontName,
    fontOptions,
    iconColorMode,
    paletteName,
    paletteOptions,
    setFontName,
    setIconColorMode,
    setPaletteName,
    updateFontFromDraft,
    updatePaletteFromDraft,
  }

  return (
    <PaletteManagerContext.Provider value={paletteManagerValue}>
      <div
        data-icon-color-mode={iconColorMode}
        data-font-profile={activeFont.name}
        className="min-h-screen w-full max-w-full overflow-x-hidden bg-background text-foreground"
        style={{
          ...activePalette.vars,
          ...activeFont.vars,
          fontFamily: "var(--font-sans)",
        }}
      >
      <aside
        className="fixed inset-y-0 left-0 z-10 flex min-w-0 flex-col border-r bg-card transition-[width] duration-200"
        style={{ width: collapsed ? "4.5rem" : "16rem" }}
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="absolute top-28 right-0 z-20 size-8 translate-x-1/2 -translate-y-1/2 rounded-full bg-background shadow-sm"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setCollapsed((current) => !current)}
        >
          <ToggleIcon className="palette-icon" aria-hidden="true" />
        </Button>

        <div
          className={cn(
            "flex items-center gap-3 border-b px-3",
            collapsed ? "h-16 justify-center px-0" : "h-16"
          )}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background">
              <LayoutDashboard className="palette-icon size-4" aria-hidden="true" />
            </div>
            <div className={cn("min-w-0", collapsed && "sr-only")}>
              <p className="truncate text-sm font-medium">Workspace</p>
              <p className="truncate text-xs text-muted-foreground">Analytics</p>
            </div>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-4 overflow-y-auto p-3">
          <SidebarSection collapsed={collapsed} title="Workspace">
            {mainNavItems.map((item) => (
              <SidebarItem
                key={item.label}
                active={isActivePath(item.href)}
                collapsed={collapsed}
                {...item}
              />
            ))}
          </SidebarSection>

          <SidebarSection
            collapsed={collapsed}
            defaultOpen={false}
            title="Components"
          >
            {componentNavItems.map((item) => (
              <SidebarItem
                key={item.label}
                active={isActivePath(item.href)}
                collapsed={collapsed}
                {...item}
              />
            ))}
          </SidebarSection>
        </nav>

        <SidebarAccountFooter collapsed={collapsed} />
      </aside>

      <main
        className="min-h-screen min-w-0 overflow-x-hidden transition-[margin-left] duration-200"
        style={{ marginLeft: collapsed ? "4.5rem" : "16rem" }}
      >
        <div className="p-4 sm:p-6">
          <IconColorModeContext.Provider value={iconColorMode}>
            <div className="mx-auto flex w-full min-w-0 max-w-[min(80rem,100%)] flex-col gap-5">
              {children}
            </div>
          </IconColorModeContext.Provider>
        </div>
      </main>
      </div>
    </PaletteManagerContext.Provider>
  )
}

export {
  DashboardShell,
  defaultDraft,
  defaultFontDraft,
  usePaletteManager,
  type FontDraft,
  type FontOption,
  type PaletteDraft,
  type PaletteOption,
}
