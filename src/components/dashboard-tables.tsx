"use client"

import {
  Fragment,
  type CSSProperties,
  type ReactNode,
  useMemo,
  useState,
} from "react"
import {
  ArrowUpDown,
  ChevronDown,
  CreditCard,
  Filter,
  FolderKanban,
  ListChecks,
  RotateCcw,
  Search,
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
import { Input } from "@/components/ui/input"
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

type ProjectStatus = "At risk" | "Healthy" | "Review"

type InvoiceStatus = "Overdue" | "Paid" | "Pending"

type ActivityType = "Alert" | "Deploy" | "Sync"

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

const projects = [
  {
    blocker: "None",
    budget: "$9,200",
    due: "May 12",
    note: "Final onboarding emails are queued for review.",
    name: "Onboarding",
    owner: "Mira",
    progress: 82,
    stage: "Build",
    status: "Healthy" as const,
    value: "$8,400",
  },
  {
    blocker: "Tax export copy",
    budget: "$6,000",
    due: "May 18",
    note: "Invoice preview is ready; team is validating edge cases.",
    name: "Billing",
    owner: "Jon",
    progress: 58,
    stage: "Review",
    status: "Review" as const,
    value: "$5,280",
  },
  {
    blocker: "Escalation rules",
    budget: "$4,500",
    due: "May 09",
    note: "Ticket routing needs a narrower fallback path before launch.",
    name: "Support",
    owner: "Nina",
    progress: 34,
    stage: "Triage",
    status: "At risk" as const,
    value: "$2,960",
  },
  {
    blocker: "None",
    budget: "$7,400",
    due: "May 22",
    note: "Event schema is stable; QA is checking dashboard parity.",
    name: "Analytics",
    owner: "Omar",
    progress: 76,
    stage: "QA",
    status: "Healthy" as const,
    value: "$6,720",
  },
  {
    blocker: "Partner API keys",
    budget: "$5,300",
    due: "May 26",
    note: "OAuth setup is pending partner-side credential approval.",
    name: "Integrations",
    owner: "Mira",
    progress: 49,
    stage: "Scope",
    status: "Review" as const,
    value: "$4,150",
  },
]

const invoices = [
  { account: "Acme Labs", amount: "$4,200", date: "May 03", id: "INV-1038", status: "Paid" as const },
  { account: "Northwind", amount: "$2,780", date: "May 08", id: "INV-1039", status: "Pending" as const },
  { account: "Kite Studio", amount: "$940", date: "Apr 28", id: "INV-1040", status: "Overdue" as const },
  { account: "Orbit Ops", amount: "$1,860", date: "May 14", id: "INV-1041", status: "Pending" as const },
]

const activity = [
  { app: "GitHub", detail: "Release branch merged", time: "09:32", type: "Deploy" as const, user: "Mira" },
  { app: "Slack", detail: "SLA alert acknowledged", time: "10:08", type: "Alert" as const, user: "Nina" },
  { app: "Notion", detail: "Project notes synced", time: "11:14", type: "Sync" as const, user: "Omar" },
  { app: "Linear", detail: "Billing issue moved to review", time: "12:26", type: "Sync" as const, user: "Jon" },
  { app: "Figma", detail: "Design handoff updated", time: "13:05", type: "Deploy" as const, user: "Mira" },
]

function projectTone(status: ProjectStatus) {
  if (status === "Healthy") {
    return "success"
  }

  if (status === "At risk") {
    return "danger"
  }

  return "warning"
}

function invoiceTone(status: InvoiceStatus) {
  if (status === "Paid") {
    return "success"
  }

  if (status === "Overdue") {
    return "danger"
  }

  return "warning"
}

function activityTone(type: ActivityType) {
  if (type === "Deploy") {
    return "success"
  }

  if (type === "Alert") {
    return "danger"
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

function DashboardTables() {
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(
    () => new Set(["Billing"])
  )
  const [projectQuery, setProjectQuery] = useState("")
  const [projectStatus, setProjectStatus] = useState<ProjectStatus | "all">("all")
  const [projectOwner, setProjectOwner] = useState<string>("all")
  const [invoiceStatus, setInvoiceStatus] = useState<InvoiceStatus | "all">("all")
  const [activityType, setActivityType] = useState<ActivityType | "all">("all")

  const owners = useMemo(
    () => Array.from(new Set(projects.map((project) => project.owner))).sort(),
    []
  )

  const filteredProjects = useMemo(() => {
    const query = projectQuery.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesQuery =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.owner.toLowerCase().includes(query) ||
        project.stage.toLowerCase().includes(query)

      return (
        matchesQuery &&
        (projectStatus === "all" || project.status === projectStatus) &&
        (projectOwner === "all" || project.owner === projectOwner)
      )
    })
  }, [projectOwner, projectQuery, projectStatus])

  const filteredInvoices = useMemo(
    () =>
      invoices.filter(
        (invoice) => invoiceStatus === "all" || invoice.status === invoiceStatus
      ),
    [invoiceStatus]
  )

  const filteredActivity = useMemo(
    () =>
      activity.filter((item) => activityType === "all" || item.type === activityType),
    [activityType]
  )

  function toggleProject(projectName: string) {
    setExpandedProjects((current) => {
      const next = new Set(current)

      if (next.has(projectName)) {
        next.delete(projectName)
      } else {
        next.add(projectName)
      }

      return next
    })
  }

  return (
    <div id="components-tables" className="scroll-mt-6 space-y-4">
      <section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
        <Card className="min-w-0">
          <CardHeader>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FolderKanban className="palette-icon size-4" aria-hidden="true" />
                  Projects
                </CardTitle>
                <CardDescription>Filter by project, owner, or status</CardDescription>
              </div>
              <Badge variant="outline">{filteredProjects.length} shown</Badge>
            </div>
            <div className="grid gap-2 pt-3 md:grid-cols-[minmax(0,1fr)_10rem_10rem_auto]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  aria-label="Search projects"
                  className="pl-8"
                  onChange={(event) => setProjectQuery(event.target.value)}
                  placeholder="Search projects"
                  value={projectQuery}
                />
              </div>
              <Select
                onValueChange={(value) => setProjectStatus(value as ProjectStatus | "all")}
                value={projectStatus}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="Healthy">Healthy</SelectItem>
                  <SelectItem value="Review">Review</SelectItem>
                  <SelectItem value="At risk">At risk</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={setProjectOwner} value={projectOwner}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Owner" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All owners</SelectItem>
                  {owners.map((owner) => (
                    <SelectItem key={owner} value={owner}>
                      {owner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setProjectOwner("all")
                  setProjectQuery("")
                  setProjectStatus("all")
                }}
              >
                <RotateCcw className="palette-icon" aria-hidden="true" />
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent className="min-w-0">
            <Table className="min-w-[760px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-9">
                    <span className="sr-only">Expand row</span>
                  </TableHead>
                  <TableHead>
                    <span className="flex items-center gap-1.5">
                      Project
                      <ArrowUpDown className="palette-icon size-3.5" aria-hidden="true" />
                    </span>
                  </TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProjects.map((project) => {
                  const expanded = expandedProjects.has(project.name)
                  const detailId = `project-${project.name.toLowerCase()}-details`

                  return (
                    <Fragment key={project.name}>
                      <TableRow aria-expanded={expanded}>
                        <TableCell>
                          <Button
                            aria-controls={detailId}
                            aria-expanded={expanded}
                            aria-label={`${expanded ? "Collapse" : "Expand"} ${project.name}`}
                            className="size-7"
                            onClick={() => toggleProject(project.name)}
                            size="icon-sm"
                            type="button"
                            variant="ghost"
                          >
                            <ChevronDown
                              className={
                                expanded
                                  ? "palette-icon rotate-180 transition-transform"
                                  : "palette-icon transition-transform"
                              }
                              aria-hidden="true"
                            />
                          </Button>
                        </TableCell>
                        <TableCell className="font-medium">{project.name}</TableCell>
                        <TableCell>{project.owner}</TableCell>
                        <TableCell>
                          <SignalBadge tone={projectTone(project.status)}>
                            {project.status}
                          </SignalBadge>
                        </TableCell>
                        <TableCell>{project.stage}</TableCell>
                        <TableCell>
                          <div className="flex min-w-32 items-center gap-2">
                            <div className="h-1.5 flex-1 rounded-full bg-muted">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${project.progress}%` }}
                              />
                            </div>
                            <span className="w-8 text-right text-xs text-muted-foreground">
                              {project.progress}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{project.due}</TableCell>
                        <TableCell className="text-right">{project.value}</TableCell>
                      </TableRow>
                      {expanded && (
                        <TableRow className="bg-muted/25 hover:bg-muted/25">
                          <TableCell
                            className="whitespace-normal px-2 py-3"
                            colSpan={8}
                            id={detailId}
                          >
                            <div className="grid gap-3 rounded-lg border bg-background p-3 md:grid-cols-[1.25fr_0.75fr_0.75fr]">
                              <div>
                                <p className="text-sm font-medium">Notes</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {project.note}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-medium">Budget</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {project.budget} planned
                                </p>
                              </div>
                              <div>
                                <p className="text-sm font-medium">Blocker</p>
                                <p className="mt-1 text-sm text-muted-foreground">
                                  {project.blocker}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </Fragment>
                  )
                })}
                {filteredProjects.length === 0 && (
                  <TableRow>
                    <TableCell
                      className="h-24 text-center text-muted-foreground"
                      colSpan={8}
                    >
                      No projects match the current filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="palette-icon size-4" aria-hidden="true" />
                  Invoices
                </CardTitle>
                <CardDescription>Compact financial table</CardDescription>
              </div>
              <Filter className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <Select
              onValueChange={(value) => setInvoiceStatus(value as InvoiceStatus | "all")}
              value={invoiceStatus}
            >
              <SelectTrigger className="mt-3 w-full">
                <SelectValue placeholder="Invoice status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All invoices</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="min-w-0">
            <Table className="min-w-[420px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div className="font-medium">{invoice.id}</div>
                      <div className="text-xs text-muted-foreground">
                        {invoice.account} · {invoice.date}
                      </div>
                    </TableCell>
                    <TableCell>
                      <SignalBadge tone={invoiceTone(invoice.status)}>
                        {invoice.status}
                      </SignalBadge>
                    </TableCell>
                    <TableCell className="text-right">{invoice.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card className="min-w-0">
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ListChecks className="palette-icon size-4" aria-hidden="true" />
                  Activity log
                </CardTitle>
                <CardDescription>Dense event table with type filter</CardDescription>
              </div>
              <Select
                onValueChange={(value) => setActivityType(value as ActivityType | "all")}
                value={activityType}
              >
                <SelectTrigger className="w-full md:w-44">
                  <SelectValue placeholder="Event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All events</SelectItem>
                  <SelectItem value="Deploy">Deploy</SelectItem>
                  <SelectItem value="Alert">Alert</SelectItem>
                  <SelectItem value="Sync">Sync</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="min-w-0">
            <Table className="min-w-[680px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Detail</TableHead>
                  <TableHead>App</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredActivity.map((item) => (
                  <TableRow key={`${item.app}-${item.time}`}>
                    <TableCell>
                      <SignalBadge tone={activityTone(item.type)}>{item.type}</SignalBadge>
                    </TableCell>
                    <TableCell className="font-medium">{item.detail}</TableCell>
                    <TableCell>{item.app}</TableCell>
                    <TableCell>{item.user}</TableCell>
                    <TableCell className="text-right">{item.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export { DashboardTables }
