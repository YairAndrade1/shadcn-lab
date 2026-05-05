"use client"

import { type CSSProperties, type ReactNode, useMemo, useState } from "react"
import {
  ArrowUpDown,
  Columns3,
  Filter,
  LayoutGrid,
  Search,
  SlidersHorizontal,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type SignalTone = "danger" | "info" | "success" | "warning"

type GridStatus = "Blocked" | "Live" | "Queued" | "Review"

type DesignSystemShowcaseSection =
  | "all"
  | "badges"
  | "buttons"
  | "data-grid"
  | "kanban"
  | "text-inputs"

const signalBadgeStyles: Record<SignalTone, CSSProperties> = {
  danger: {
    backgroundColor: "var(--signal-danger-bg, transparent)",
    borderColor: "var(--signal-danger-border, var(--border))",
    color: "var(--signal-danger, var(--foreground))",
  },
  info: {
    backgroundColor: "var(--signal-info-bg, transparent)",
    borderColor: "var(--signal-info-border, var(--border))",
    color: "var(--signal-info, var(--foreground))",
  },
  success: {
    backgroundColor: "var(--signal-success-bg, transparent)",
    borderColor: "var(--signal-success-border, var(--border))",
    color: "var(--signal-success, var(--foreground))",
  },
  warning: {
    backgroundColor: "var(--signal-warning-bg, transparent)",
    borderColor: "var(--signal-warning-border, var(--border))",
    color: "var(--signal-warning, var(--foreground))",
  },
}

const kanbanColumns = [
  {
    items: [
      { owner: "Mira", title: "Import CSV mapping" },
      { owner: "Jon", title: "Plan billing states" },
    ],
    title: "Backlog",
  },
  {
    items: [
      { owner: "Nina", title: "Triage SLA alerts" },
      { owner: "Omar", title: "QA chart colors" },
    ],
    title: "In progress",
  },
  {
    items: [{ owner: "Mira", title: "Review dashboard filters" }],
    title: "Review",
  },
]

const gridRows = [
  {
    id: "DS-104",
    owner: "Mira",
    priority: "High",
    status: "Live" as const,
    title: "Dashboard cards",
  },
  {
    id: "DS-105",
    owner: "Jon",
    priority: "Medium",
    status: "Queued" as const,
    title: "Invoice filters",
  },
  {
    id: "DS-106",
    owner: "Nina",
    priority: "High",
    status: "Blocked" as const,
    title: "Support workflow",
  },
  {
    id: "DS-107",
    owner: "Omar",
    priority: "Low",
    status: "Review" as const,
    title: "Chart legends",
  },
  {
    id: "DS-108",
    owner: "Mira",
    priority: "Medium",
    status: "Live" as const,
    title: "Kanban polish",
  },
]

function statusTone(status: GridStatus): SignalTone {
  if (status === "Live") {
    return "success"
  }

  if (status === "Blocked") {
    return "danger"
  }

  if (status === "Review") {
    return "warning"
  }

  return "info"
}

function SignalBadge({
  children,
  tone,
}: {
  children: ReactNode
  tone: SignalTone
}) {
  return (
    <Badge className="signal-badge" style={signalBadgeStyles[tone]} variant="outline">
      {children}
    </Badge>
  )
}

function DesignSystemShowcase({
  section = "all",
}: {
  section?: DesignSystemShowcaseSection
}) {
  const [onlyMine, setOnlyMine] = useState(true)
  const [showArchived, setShowArchived] = useState(false)
  const [status, setStatus] = useState<GridStatus | "all">("all")
  const [query, setQuery] = useState("")
  const [selectedRows, setSelectedRows] = useState<Set<string>>(
    () => new Set(["DS-104", "DS-108"])
  )

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return gridRows.filter((row) => {
      const matchesStatus = status === "all" || row.status === status
      const matchesQuery =
        !normalizedQuery ||
        row.title.toLowerCase().includes(normalizedQuery) ||
        row.owner.toLowerCase().includes(normalizedQuery) ||
        row.id.toLowerCase().includes(normalizedQuery)

      return matchesStatus && matchesQuery
    })
  }, [query, status])

  const allVisibleSelected =
    filteredRows.length > 0 &&
    filteredRows.every((row) => selectedRows.has(row.id))
  const showBadges = section === "all" || section === "badges"
  const showButtons = section === "all" || section === "buttons"
  const showDataGrid = section === "all" || section === "data-grid"
  const showKanban = section === "all" || section === "kanban"
  const showPrimitives =
    section === "all" ||
    section === "badges" ||
    section === "buttons" ||
    section === "text-inputs"
  const showTextInputs = section === "all" || section === "text-inputs"

  function toggleRow(id: string) {
    setSelectedRows((current) => {
      const next = new Set(current)

      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }

      return next
    })
  }

  function toggleVisibleRows() {
    setSelectedRows((current) => {
      const next = new Set(current)

      if (allVisibleSelected) {
        filteredRows.forEach((row) => next.delete(row.id))
      } else {
        filteredRows.forEach((row) => next.add(row.id))
      }

      return next
    })
  }

  return (
    <div className="space-y-4">
      {(showPrimitives || showKanban) && (
        <section
          id="components-primitives"
          className="grid min-w-0 scroll-mt-6 gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
        >
          {showPrimitives && (
            <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SlidersHorizontal className="palette-icon size-4" aria-hidden="true" />
              Primitives
            </CardTitle>
            <CardDescription>Checkboxes, labels, inputs, badges, and popover filters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {showTextInputs && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="workspace-name">Workspace name</Label>
                    <Input id="workspace-name" defaultValue="Analytics workspace" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="owner-email">Owner email</Label>
                    <Input id="owner-email" defaultValue="team@example.com" type="email" />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex items-start gap-3 rounded-md border bg-background p-3">
                    <Checkbox checked={onlyMine} onCheckedChange={(value) => setOnlyMine(value === true)} />
                    <span>
                      <span className="block text-sm font-medium">Only my work</span>
                      <span className="block text-sm text-muted-foreground">Scope tables and kanban to assigned items.</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-3 rounded-md border bg-background p-3">
                    <Checkbox checked={showArchived} onCheckedChange={(value) => setShowArchived(value === true)} />
                    <span>
                      <span className="block text-sm font-medium">Show archived</span>
                      <span className="block text-sm text-muted-foreground">Include completed rows in filtered views.</span>
                    </span>
                  </label>
                </div>
              </>
            )}

            {showButtons && (
              <div id="components-actions" className="scroll-mt-6 rounded-md border bg-background p-3">
              <Label className="mb-3 block">Buttons</Label>
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button">Default</Button>
                <Button type="button" variant="secondary">
                  Secondary
                </Button>
                <Button type="button" variant="outline">
                  Outline
                </Button>
                <Button type="button" variant="ghost">
                  Ghost
                </Button>
              </div>
            </div>
            )}

            {showBadges && (
              <div id="components-badges" className="flex scroll-mt-6 flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <SignalBadge tone="success">Live</SignalBadge>
              <SignalBadge tone="danger">Blocked</SignalBadge>
            </div>
            )}

            {showTextInputs && (
              <Popover>
              <PopoverTrigger asChild>
                <Button type="button" variant="outline">
                  <Filter className="palette-icon" aria-hidden="true" />
                  Popover filters
                </Button>
              </PopoverTrigger>
              <PopoverContent align="start">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium">View options</p>
                    <p className="text-sm text-muted-foreground">Popover composed with shadcn-style primitives.</p>
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox checked={onlyMine} onCheckedChange={(value) => setOnlyMine(value === true)} />
                    Assigned to me
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox checked={showArchived} onCheckedChange={(value) => setShowArchived(value === true)} />
                    Include archived
                  </label>
                </div>
              </PopoverContent>
            </Popover>
            )}
          </CardContent>
        </Card>
          )}

          {showKanban && (
            <Card id="components-kanban" className="scroll-mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Columns3 className="palette-icon size-4" aria-hidden="true" />
              Kanban
            </CardTitle>
            <CardDescription>Complex layout built from cards, badges, and labels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              {kanbanColumns.map((column) => (
                <div key={column.title} className="rounded-lg border bg-background p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium">{column.title}</p>
                    <Badge variant="outline">{column.items.length}</Badge>
                  </div>
                  <div className="mt-3 space-y-2">
                    {column.items.map((item) => (
                      <div key={item.title} className="rounded-md border bg-card p-3 shadow-xs">
                        <p className="text-sm font-medium">{item.title}</p>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <span className="text-xs text-muted-foreground">{item.owner}</span>
                          <SignalBadge tone={column.title === "Review" ? "warning" : "info"}>
                            Task
                          </SignalBadge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
          )}
        </section>
      )}

      {showDataGrid && (
        <section id="components-data-grid" className="scroll-mt-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <LayoutGrid className="palette-icon size-4" aria-hidden="true" />
                  Data grid
                </CardTitle>
                <CardDescription>Selectable table, toolbar filters, sorting hint, and pagination</CardDescription>
              </div>
              <Badge variant="outline">{selectedRows.size} selected</Badge>
            </div>
            <div className="grid gap-2 pt-3 md:grid-cols-[minmax(0,1fr)_10rem_auto]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  aria-label="Search data grid"
                  className="pl-8"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search grid"
                  value={query}
                />
              </div>
              <Select
                onValueChange={(value) => setStatus(value as GridStatus | "all")}
                value={status}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="Live">Live</SelectItem>
                  <SelectItem value="Queued">Queued</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="Blocked">Blocked</SelectItem>
                </SelectContent>
              </Select>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setQuery("")
                  setStatus("all")
                }}
              >
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-9">
                    <Checkbox
                      aria-label="Select visible rows"
                      checked={allVisibleSelected}
                      onCheckedChange={toggleVisibleRows}
                    />
                  </TableHead>
                  <TableHead>
                    <span className="flex items-center gap-1.5">
                      ID
                      <ArrowUpDown className="palette-icon size-3.5" aria-hidden="true" />
                    </span>
                  </TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRows.map((row) => (
                  <TableRow key={row.id} data-state={selectedRows.has(row.id) ? "selected" : undefined}>
                    <TableCell>
                      <Checkbox
                        aria-label={`Select ${row.id}`}
                        checked={selectedRows.has(row.id)}
                        onCheckedChange={() => toggleRow(row.id)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">{row.id}</TableCell>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.owner}</TableCell>
                    <TableCell>
                      <SignalBadge tone={statusTone(row.status)}>{row.status}</SignalBadge>
                    </TableCell>
                    <TableCell className="text-right">{row.priority}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex flex-col gap-3 border-t pt-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {filteredRows.length} of {gridRows.length} rows
              </p>
              <Pagination className="justify-start sm:justify-end">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink isActive>1</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink>2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </CardContent>
        </Card>
      </section>
      )}
    </div>
  )
}

export { DesignSystemShowcase, type DesignSystemShowcaseSection }
