import { Badge } from "@/components/ui/badge"
import {
  DashboardBarChart,
  DashboardChannelMixChart,
  DashboardForecastChart,
  DashboardHorizontalBarChart,
  DashboardKpiAreaChart,
  DashboardLineChart,
} from "@/components/dashboard-charts"
import { DashboardTables } from "@/components/dashboard-tables"
import { ConnectedAppsCard } from "@/components/connected-apps-card"
import { FileUploadCard } from "@/components/file-upload-card"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import { DatePicker } from "@/components/ui/date-picker"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import type { CSSProperties } from "react"
import {
  Activity,
  BarChart3,
  Bell,
  CalendarDays,
  DollarSign,
  Download,
  Globe2,
  KeyRound,
  LockKeyhole,
  Mail,
  MessageCircleWarning,
  Monitor,
  Moon,
  Palette,
  Percent,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  TrendingUp,
  User,
  Users,
  type LucideIcon,
} from "lucide-react"

type SignalTone = "danger" | "info" | "success" | "warning"

const signalStyles: Record<
  SignalTone,
  CSSProperties & Record<`--${string}`, string>
> = {
  danger: {
    "--signal-bg": "var(--signal-danger-bg, transparent)",
    "--signal-border": "var(--signal-danger-border, var(--border))",
    "--signal-color": "var(--signal-danger, var(--foreground))",
  },
  info: {
    "--signal-bg": "var(--signal-info-bg, transparent)",
    "--signal-border": "var(--signal-info-border, var(--border))",
    "--signal-color": "var(--signal-info, var(--foreground))",
  },
  success: {
    "--signal-bg": "var(--signal-success-bg, transparent)",
    "--signal-border": "var(--signal-success-border, var(--border))",
    "--signal-color": "var(--signal-success, var(--foreground))",
  },
  warning: {
    "--signal-bg": "var(--signal-warning-bg, transparent)",
    "--signal-border": "var(--signal-warning-border, var(--border))",
    "--signal-color": "var(--signal-warning, var(--foreground))",
  },
}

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

const metrics = [
  {
    label: "Revenue",
    value: "$42,380",
    change: "+12.4%",
    detail: "vs. last month",
    icon: DollarSign,
    tone: "warning" as const,
    trend: [35, 42, 38, 51, 56, 64],
  },
  {
    label: "Customers",
    value: "1,248",
    change: "+8.1%",
    detail: "82 added",
    icon: Users,
    tone: "success" as const,
    trend: [28, 32, 41, 44, 52, 58],
  },
  {
    label: "Conversion",
    value: "6.8%",
    change: "+1.6%",
    detail: "from trials",
    icon: Percent,
    tone: "info" as const,
    trend: [22, 24, 19, 31, 33, 39],
  },
  {
    label: "Open tickets",
    value: "23",
    change: "-4",
    detail: "needs review",
    icon: MessageCircleWarning,
    tone: "danger" as const,
    trend: [48, 42, 39, 34, 30, 24],
  },
]

const revenueData = [
  { label: "Jan", value: 32 },
  { label: "Feb", value: 48 },
  { label: "Mar", value: 44 },
  { label: "Apr", value: 61 },
  { label: "May", value: 72 },
  { label: "Jun", value: 84 },
]

const trafficData = [
  { label: "Mon", value: 18 },
  { label: "Tue", value: 42 },
  { label: "Wed", value: 35 },
  { label: "Thu", value: 58 },
  { label: "Fri", value: 51 },
  { label: "Sat", value: 67 },
  { label: "Sun", value: 74 },
]

const channelData = [
  { label: "Search", value: 42 },
  { label: "Direct", value: 28 },
  { label: "Social", value: 19 },
  { label: "Referral", value: 11 },
]

const forecastData = [
  { label: "Jan", actual: 32, target: 36 },
  { label: "Feb", actual: 48, target: 42 },
  { label: "Mar", actual: 44, target: 48 },
  { label: "Apr", actual: 61, target: 55 },
  { label: "May", actual: 72, forecast: 72, target: 62 },
  { label: "Jun", forecast: 84, target: 70 },
  { label: "Jul", forecast: 91, target: 78 },
  { label: "Aug", forecast: 98, target: 86 },
]

const channelMixData = [
  { label: "W1", direct: 18, referral: 8, search: 34, social: 14 },
  { label: "W2", direct: 22, referral: 10, search: 38, social: 18 },
  { label: "W3", direct: 24, referral: 12, search: 42, social: 21 },
  { label: "W4", direct: 26, referral: 11, search: 47, social: 24 },
  { label: "W5", direct: 31, referral: 13, search: 49, social: 28 },
  { label: "W6", direct: 34, referral: 16, search: 54, social: 31 },
]

function MetricCard({
  label,
  value,
  change,
  detail,
  icon: Icon,
  tone,
  trend,
}: {
  label: string
  value: string
  change: string
  detail: string
  icon: LucideIcon
  tone: SignalTone
  trend: number[]
}) {
  return (
    <Card size="sm" className="min-h-36" style={signalStyles[tone]}>
      <CardHeader className="gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="signal-icon-box flex size-8 items-center justify-center rounded-md border">
              <Icon className="palette-icon size-4" aria-hidden="true" />
            </span>
            <CardDescription>{label}</CardDescription>
          </div>
          <Badge className="signal-badge" style={signalBadgeStyles[tone]} variant="outline">
            {change}
          </Badge>
        </div>
        <div>
          <CardTitle className="text-3xl leading-none">{value}</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
        </div>
        <DashboardKpiAreaChart
          color="var(--signal-color, var(--primary))"
          data={trend}
          label={label}
        />
      </CardHeader>
    </Card>
  )
}

export default function Home() {
  return (
    <>
        <header
          id="dashboard"
          className="flex min-w-0 scroll-mt-6 flex-col gap-3 rounded-xl border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
            <p className="text-sm text-muted-foreground">May 2026 workspace report</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <Download className="palette-icon" aria-hidden="true" />
              Export
            </Button>
            <Button>
              <Plus className="palette-icon" aria-hidden="true" />
              this is a button
            </Button>
          </div>
        </header>

        <Tabs defaultValue="overview" className="gap-5">
          <TabsList className="grid w-full grid-cols-2 sm:w-fit">
            <TabsTrigger value="overview">
              <BarChart3 className="palette-icon" aria-hidden="true" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="palette-icon" aria-hidden="true" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="m-0 space-y-5">
            <section className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </section>

            <section
              id="integrations"
              className="grid min-w-0 scroll-mt-6 gap-4 lg:grid-cols-2 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.35fr)]"
            >
              <ConnectedAppsCard />

              <FileUploadCard />

              <Card className="lg:col-span-2 2xl:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="palette-icon size-4" aria-hidden="true" />
                    Traffic
                  </CardTitle>
                  <CardDescription>Visits by day</CardDescription>
                </CardHeader>
                <CardContent>
                  <DashboardLineChart data={trafficData} />
                </CardContent>
              </Card>
            </section>

            <section
              id="components-charts"
              className="grid min-w-0 scroll-mt-6 gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="palette-icon size-4" aria-hidden="true" />
                    Revenue
                  </CardTitle>
                  <CardDescription>Monthly recurring revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <DashboardBarChart data={revenueData} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Share2 className="palette-icon size-4" aria-hidden="true" />
                    Channels
                  </CardTitle>
                  <CardDescription>Lead source share</CardDescription>
                </CardHeader>
                <CardContent>
                  <DashboardHorizontalBarChart data={channelData} />
                </CardContent>
              </Card>
            </section>

            <section className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="palette-icon size-4" aria-hidden="true" />
                    Forecast
                  </CardTitle>
                  <CardDescription>Actuals, target, and projected revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <DashboardForecastChart data={forecastData} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Share2 className="palette-icon size-4" aria-hidden="true" />
                    Acquisition mix
                  </CardTitle>
                  <CardDescription>Weekly channel contribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <DashboardChannelMixChart data={channelMixData} />
                </CardContent>
              </Card>
            </section>

            <DashboardTables />
          </TabsContent>

          <TabsContent id="settings" value="settings" className="m-0 scroll-mt-6">
            <form className="space-y-4">
              <section className="grid gap-4 xl:grid-cols-[16rem_minmax(0,1fr)]">
                <Card className="h-fit">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="palette-icon size-4" aria-hidden="true" />
                      Settings
                    </CardTitle>
                    <CardDescription>Workspace preferences</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-1">
                    {[
                      { icon: User, label: "Profile" },
                      { icon: Palette, label: "Theme" },
                      { icon: ShieldCheck, label: "Security" },
                      { icon: Bell, label: "Notifications" },
                      { icon: BarChart3, label: "Reports" },
                    ].map((item) => (
                      <Button
                        className="justify-start"
                        key={item.label}
                        type="button"
                        variant={item.label === "Profile" ? "secondary" : "ghost"}
                      >
                        <item.icon className="palette-icon" aria-hidden="true" />
                        {item.label}
                      </Button>
                    ))}
                  </CardContent>
                </Card>

                <div className="min-w-0 space-y-4">
                  <Card>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <User className="palette-icon size-4" aria-hidden="true" />
                            Profile
                          </CardTitle>
                          <CardDescription>Identity and regional defaults.</CardDescription>
                        </div>
                        <Badge variant="secondary">Admin</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <Avatar size="lg">
                          <AvatarFallback>YA</AvatarFallback>
                        </Avatar>
                        <div className="grid flex-1 gap-3 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="display-name">Display name</Label>
                            <Input id="display-name" name="displayName" defaultValue="Yair" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="profile-role">Role</Label>
                            <Input id="profile-role" name="profileRole" defaultValue="Workspace admin" />
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="owner-email">Email</Label>
                          <InputGroup>
                            <InputGroupAddon>
                              <Mail className="palette-icon size-4" aria-hidden="true" />
                            </InputGroupAddon>
                            <InputGroupInput
                              id="owner-email"
                              name="ownerEmail"
                              defaultValue="ops@example.com"
                              type="email"
                            />
                          </InputGroup>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone</Label>
                          <NativeSelect id="timezone" name="timezone" className="w-full" defaultValue="bogota">
                            <NativeSelectOption value="bogota">America/Bogota</NativeSelectOption>
                            <NativeSelectOption value="new-york">America/New York</NativeSelectOption>
                            <NativeSelectOption value="utc">UTC</NativeSelectOption>
                          </NativeSelect>
                        </div>
                      </div>

                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                          <div>
                            <Label htmlFor="profile-visible">Public profile</Label>
                            <p className="text-sm text-muted-foreground">Show name on shared reports.</p>
                          </div>
                          <Switch id="profile-visible" name="profileVisible" defaultChecked />
                        </div>
                        <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                          <div>
                            <Label htmlFor="regional-format">Regional format</Label>
                            <p className="text-sm text-muted-foreground">Use local dates and numbers.</p>
                          </div>
                          <Switch id="regional-format" name="regionalFormat" defaultChecked />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <section className="grid gap-4 xl:grid-cols-2">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Palette className="palette-icon size-4" aria-hidden="true" />
                          Theme
                        </CardTitle>
                        <CardDescription>Appearance, density, and chart defaults.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <RadioGroup defaultValue="system" name="themeMode" className="grid gap-2 sm:grid-cols-3">
                          <label className="flex items-center gap-2 rounded-md border bg-background p-3">
                            <Monitor className="palette-icon size-4" aria-hidden="true" />
                            <RadioGroupItem id="theme-system" value="system" />
                            <span className="text-sm font-medium">System</span>
                          </label>
                          <label className="flex items-center gap-2 rounded-md border bg-background p-3">
                            <Palette className="palette-icon size-4" aria-hidden="true" />
                            <RadioGroupItem id="theme-light" value="light" />
                            <span className="text-sm font-medium">Light</span>
                          </label>
                          <label className="flex items-center gap-2 rounded-md border bg-background p-3">
                            <Moon className="palette-icon size-4" aria-hidden="true" />
                            <RadioGroupItem id="theme-dark" value="dark" />
                            <span className="text-sm font-medium">Dark</span>
                          </label>
                        </RadioGroup>

                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="color-palette">Palette</Label>
                            <Select name="colorPalette" defaultValue="vivid-signal">
                              <SelectTrigger id="color-palette" className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="neutral">Neutral</SelectItem>
                                <SelectItem value="vivid-signal">Vivid Signal</SelectItem>
                                <SelectItem value="graphite">Graphite</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="primary-chart">Primary chart</Label>
                            <Select name="primaryChart" defaultValue="area">
                              <SelectTrigger id="primary-chart" className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="area">Area chart</SelectItem>
                                <SelectItem value="line">Line chart</SelectItem>
                                <SelectItem value="bar">Bar chart</SelectItem>
                                <SelectItem value="radar">Radar chart</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-4">
                            <Label htmlFor="interface-scale">Interface scale</Label>
                            <span className="text-sm text-muted-foreground">100%</span>
                          </div>
                          <Slider id="interface-scale" name="interfaceScale" defaultValue={[50]} max={100} step={10} />
                        </div>

                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <Label htmlFor="show-grid" className="leading-5">Show chart grid</Label>
                            <Switch id="show-grid" name="showGrid" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <Label htmlFor="original-icons" className="leading-5">Original icon colors</Label>
                            <Switch id="original-icons" name="originalIcons" defaultChecked />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <ShieldCheck className="palette-icon size-4" aria-hidden="true" />
                          Security
                        </CardTitle>
                        <CardDescription>Access controls and session policy.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="current-password">Current password</Label>
                            <InputGroup>
                              <InputGroupAddon>
                                <LockKeyhole className="palette-icon size-4" aria-hidden="true" />
                              </InputGroupAddon>
                              <InputGroupInput
                                id="current-password"
                                name="currentPassword"
                                placeholder="••••••••"
                                type="password"
                              />
                            </InputGroup>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="session-timeout">Session timeout</Label>
                            <Select name="sessionTimeout" defaultValue="30">
                              <SelectTrigger id="session-timeout" className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="15">15 minutes</SelectItem>
                                <SelectItem value="30">30 minutes</SelectItem>
                                <SelectItem value="60">1 hour</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid gap-3">
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <div>
                              <Label htmlFor="two-factor">Two-factor authentication</Label>
                              <p className="text-sm text-muted-foreground">Require a code at sign in.</p>
                            </div>
                            <Switch id="two-factor" name="twoFactor" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <div>
                              <Label htmlFor="new-device">New device approval</Label>
                              <p className="text-sm text-muted-foreground">Ask admins to approve unknown devices.</p>
                            </div>
                            <Switch id="new-device" name="newDeviceApproval" />
                          </div>
                        </div>

                        <div className="grid gap-2">
                          <div className="flex items-center justify-between gap-3 rounded-md border bg-background p-3">
                            <div className="flex items-center gap-3">
                              <Monitor className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
                              <div>
                                <p className="text-sm font-medium">MacBook Pro</p>
                                <p className="text-sm text-muted-foreground">Bogota · active now</p>
                              </div>
                            </div>
                            <Badge variant="outline">Current</Badge>
                          </div>
                          <div className="flex items-center justify-between gap-3 rounded-md border bg-background p-3">
                            <div className="flex items-center gap-3">
                              <Smartphone className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
                              <div>
                                <p className="text-sm font-medium">iPhone</p>
                                <p className="text-sm text-muted-foreground">Last seen yesterday</p>
                              </div>
                            </div>
                            <Button type="button" variant="outline">Review</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </section>

                  <section className="grid gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Bell className="palette-icon size-4" aria-hidden="true" />
                          Notifications
                        </CardTitle>
                        <CardDescription>Email, Slack, and mobile preferences.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-3">
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <div>
                              <Label htmlFor="weekly-email" className="leading-5">Weekly email</Label>
                              <p className="text-sm text-muted-foreground">Send every Monday morning.</p>
                            </div>
                            <Switch id="weekly-email" name="weeklyEmail" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <div>
                              <Label htmlFor="slack-alerts" className="leading-5">Slack alerts</Label>
                              <p className="text-sm text-muted-foreground">Notify only on status changes.</p>
                            </div>
                            <Switch id="slack-alerts" name="slackAlerts" />
                          </div>
                          <div className="flex items-center justify-between gap-4 rounded-md border bg-background p-3">
                            <div>
                              <Label htmlFor="mobile-push" className="leading-5">Mobile push</Label>
                              <p className="text-sm text-muted-foreground">Send urgent alerts to signed-in devices.</p>
                            </div>
                            <Switch id="mobile-push" name="mobilePush" defaultChecked />
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <label className="flex items-start gap-3 rounded-md border bg-background p-3">
                            <Checkbox name="notifyRevenue" defaultChecked />
                            <span>
                              <span className="block text-sm font-medium">Revenue changes</span>
                              <span className="block text-sm text-muted-foreground">Large movement in MRR.</span>
                            </span>
                          </label>
                          <label className="flex items-start gap-3 rounded-md border bg-background p-3">
                            <Checkbox name="notifySecurity" defaultChecked />
                            <span>
                              <span className="block text-sm font-medium">Security events</span>
                              <span className="block text-sm text-muted-foreground">New logins and access updates.</span>
                            </span>
                          </label>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <SlidersHorizontal className="palette-icon size-4" aria-hidden="true" />
                          Reports
                        </CardTitle>
                        <CardDescription>Cadence, sharing, and dashboard thresholds.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-3 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label htmlFor="report-frequency">Frequency</Label>
                            <Select name="frequency" defaultValue="weekly">
                              <SelectTrigger id="report-frequency" className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="daily">Daily</SelectItem>
                                <SelectItem value="weekly">Weekly</SelectItem>
                                <SelectItem value="monthly">Monthly</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>
                              <CalendarDays className="palette-icon size-4" aria-hidden="true" />
                              Start date
                            </Label>
                            <DatePicker className="w-full" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="sharing-mode">
                              <Globe2 className="palette-icon size-4" aria-hidden="true" />
                              Sharing
                            </Label>
                            <Select name="sharingMode" defaultValue="workspace">
                              <SelectTrigger id="sharing-mode" className="w-full">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="private">Private</SelectItem>
                                <SelectItem value="workspace">Workspace</SelectItem>
                                <SelectItem value="public-link">Public link</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-4">
                              <Label htmlFor="revenue-target">Revenue target</Label>
                              <span className="text-sm text-muted-foreground">$70k</span>
                            </div>
                            <Slider id="revenue-target" name="revenueTarget" defaultValue={[70]} max={100} step={5} />
                          </div>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-4">
                              <Label htmlFor="health-threshold">Health threshold</Label>
                              <span className="text-sm text-muted-foreground">82%</span>
                            </div>
                            <Slider id="health-threshold" name="healthThreshold" defaultValue={[82]} max={100} step={1} />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label>Export format</Label>
                          <ButtonGroup>
                            <Button type="button" variant="outline">PDF</Button>
                            <Button type="button" variant="outline">CSV</Button>
                            <Button type="button" variant="outline">XLSX</Button>
                          </ButtonGroup>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="summary-notes">Report notes</Label>
                          <Textarea
                            id="summary-notes"
                            name="summaryNotes"
                            placeholder="Add guidance for this report cycle."
                            className="min-h-24"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </section>

                  <Card>
                    <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <KeyRound className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
                        <div>
                          <p className="font-medium">Settings changes are local to this demo.</p>
                          <p className="text-sm text-muted-foreground">The controls are visual examples for a complete settings workspace.</p>
                        </div>
                      </div>
                      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button type="reset" variant="outline">
                          <RotateCcw className="palette-icon" aria-hidden="true" />
                          Reset
                        </Button>
                        <Button type="submit">
                          <Save className="palette-icon" aria-hidden="true" />
                          Save settings
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>
            </form>
          </TabsContent>
        </Tabs>
    </>
  )
}
