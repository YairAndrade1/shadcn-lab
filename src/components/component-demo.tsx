"use client"

import * as React from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { toast } from "sonner"
import {
  AlertCircle,
  Bell,
  Check,
  Command as CommandIcon,
  Component,
  CreditCard,
  FileText,
  Mail,
  Settings,
} from "lucide-react"

import { ChartsShowcase } from "@/components/charts-showcase"
import { ConnectedAppsCard } from "@/components/connected-apps-card"
import { DashboardTables } from "@/components/dashboard-tables"
import {
  DesignSystemShowcase,
  type DesignSystemShowcaseSection,
} from "@/components/design-system-showcase"
import { FileUploadCard } from "@/components/file-upload-card"
import { PaletteShowcase } from "@/components/palette-showcase"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DataTable } from "@/components/ui/data-table"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { TypographyH1, TypographyH2, TypographyMuted, TypographyP } from "@/components/ui/typography"

type Payment = {
  amount: number
  email: string
  id: string
  status: "failed" | "processing" | "success"
}

const payments: Payment[] = [
  { amount: 316, email: "ken99@example.com", id: "728ed52f", status: "success" },
  { amount: 242, email: "abe45@example.com", id: "489e1d42", status: "processing" },
  { amount: 721, email: "carmella@example.com", id: "4f96e3a1", status: "failed" },
]

const paymentColumns: ColumnDef<Payment>[] = [
  { accessorKey: "status", header: "Status" },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => (
      <div className="text-right font-medium">
        {new Intl.NumberFormat("en-US", {
          currency: "USD",
          style: "currency",
        }).format(row.getValue("amount"))}
      </div>
    ),
  },
]

function DemoSurface({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-5">{children}</CardContent>
    </Card>
  )
}

function VariantGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid min-w-0 gap-4 xl:grid-cols-2">{children}</div>
}

function VariantCard({
  children,
  description,
  title,
}: {
  children: React.ReactNode
  description?: string
  title: string
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

function InstalledNote({ title }: { title: string }) {
  return (
    <DemoSurface>
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-md border bg-background">
          <Component className="palette-icon size-4" aria-hidden="true" />
        </span>
        <div>
          <p className="font-medium">{title} is installed</p>
          <p className="text-sm text-muted-foreground">
            This route is part of the complete shadcn catalog inventory.
          </p>
        </div>
      </div>
    </DemoSurface>
  )
}

function ButtonVariants() {
  return (
    <VariantGrid>
      <VariantCard title="Variants" description="Primary actions, secondary actions, quiet actions, and destructive actions.">
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </VariantCard>

      <VariantCard title="Sizes" description="Compact controls for dense dashboard surfaces.">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Confirm">
            <Check aria-hidden="true" />
          </Button>
        </div>
      </VariantCard>

      <VariantCard title="Button group" description="Segmented actions without separate spacing decisions.">
        <ButtonGroup>
          <Button variant="outline">Day</Button>
          <Button variant="outline">Week</Button>
          <Button variant="outline">Month</Button>
        </ButtonGroup>
      </VariantCard>

      <VariantCard title="States" description="Disabled and loading-adjacent examples.">
        <div className="flex flex-wrap gap-2">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Exporting
          </Button>
        </div>
      </VariantCard>
    </VariantGrid>
  )
}

function BadgeVariants() {
  return (
    <VariantGrid>
      <VariantCard title="Base variants" description="The core badge styles from the shadcn primitive.">
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="ghost">Ghost</Badge>
        </div>
      </VariantCard>

      <VariantCard title="Status badges" description="Palette-aware status examples used in dashboard tables.">
        <div className="flex flex-wrap gap-2">
          <Badge
            className="signal-badge"
            style={{
              backgroundColor: "var(--signal-success-bg)",
              borderColor: "var(--signal-success-border)",
              color: "var(--signal-success)",
            }}
            variant="outline"
          >
            Live
          </Badge>
          <Badge
            className="signal-badge"
            style={{
              backgroundColor: "var(--signal-warning-bg)",
              borderColor: "var(--signal-warning-border)",
              color: "var(--signal-warning)",
            }}
            variant="outline"
          >
            Review
          </Badge>
          <Badge
            className="signal-badge"
            style={{
              backgroundColor: "var(--signal-danger-bg)",
              borderColor: "var(--signal-danger-border)",
              color: "var(--signal-danger)",
            }}
            variant="outline"
          >
            Blocked
          </Badge>
        </div>
      </VariantCard>
    </VariantGrid>
  )
}

function BreadcrumbVariants({ title }: { title: string }) {
  return (
    <VariantGrid>
      <VariantCard title="Simple path">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </VariantCard>

      <VariantCard title="Nested path" description="Useful for component libraries with grouped sections.">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Workspace</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/components">Components</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </VariantCard>
    </VariantGrid>
  )
}

function CalendarVariants() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 4, 5))

  return (
    <VariantGrid>
      <VariantCard title="Single date" description="Direct calendar selection.">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </VariantCard>

      <VariantCard title="Date picker" description="Calendar composed inside a popover trigger.">
        <DatePicker />
      </VariantCard>

      <VariantCard title="Static month" description="Read-only preview for dense layouts.">
        <Calendar disabled mode="single" selected={new Date(2026, 4, 15)} />
      </VariantCard>
    </VariantGrid>
  )
}

function CardVariants() {
  return (
    <VariantGrid>
      <Card>
        <CardHeader>
          <CardTitle>Default card</CardTitle>
          <CardDescription>Subtle border, shared shadow, structured content.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">This is the base outer container pattern.</p>
        </CardContent>
      </Card>

      <Card size="sm">
        <CardHeader>
          <CardTitle>Small card</CardTitle>
          <CardDescription>Reduced spacing for dense dashboards.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Useful for compact metrics and small panels.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Card with footer</CardTitle>
          <CardDescription>Footer separates persistent actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm">Keep form or workflow actions anchored below content.</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </CardFooter>
      </Card>
    </VariantGrid>
  )
}

function ComponentDemo({ slug, title }: { slug: string; title: string }) {
  if (slug === "chart") return <ChartsShowcase />
  if (slug === "data-grid") return <DesignSystemShowcase section="data-grid" />
  if (slug === "data-table") return <DataTable columns={paymentColumns} data={payments} />
  if (slug === "kanban") return <DesignSystemShowcase section="kanban" />
  if (slug === "tables" || slug === "table") return <DashboardTables />
  if (slug === "upload") return <FileUploadCard />
  if (slug === "integrations") return <ConnectedAppsCard />
  if (slug === "palettes") return <PaletteShowcase />
  if (slug === "badge") return <BadgeVariants />
  if (slug === "breadcrumb") return <BreadcrumbVariants title={title} />
  if (slug === "button") return <ButtonVariants />
  if (slug === "calendar" || slug === "date-picker") return <CalendarVariants />
  if (slug === "card") return <CardVariants />

  const showcaseSection: Record<string, DesignSystemShowcaseSection> = {
    checkbox: "text-inputs",
    input: "text-inputs",
    label: "text-inputs",
  }

  if (showcaseSection[slug]) {
    return <DesignSystemShowcase section={showcaseSection[slug]} />
  }

  switch (slug) {
    case "accordion":
      return (
        <DemoSurface>
          <Accordion className="w-full" defaultValue="item-1" type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Revenue report</AccordionTrigger>
              <AccordionContent>Monthly revenue and customer movement are ready.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>System status</AccordionTrigger>
              <AccordionContent>All integrations synced in the last hour.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </DemoSurface>
      )
    case "alert":
      return (
        <Alert>
          <AlertCircle className="size-4" aria-hidden="true" />
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>One integration needs a token refresh.</AlertDescription>
        </Alert>
      )
    case "alert-dialog":
      return (
        <DemoSurface>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline">Open alert dialog</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Archive this report?</AlertDialogTitle>
                <AlertDialogDescription>
                  This keeps the report read-only for the workspace.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Archive</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DemoSurface>
      )
    case "aspect-ratio":
      return (
        <DemoSurface>
          <AspectRatio className="rounded-md border bg-muted" ratio={16 / 9}>
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              16:9 preview
            </div>
          </AspectRatio>
        </DemoSurface>
      )
    case "avatar":
      return (
        <DemoSurface>
          <AvatarGroup>
            <Avatar><AvatarFallback>MR</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>JS</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>NO</AvatarFallback></Avatar>
            <AvatarGroupCount>+4</AvatarGroupCount>
          </AvatarGroup>
        </DemoSurface>
      )
    case "button-group":
      return (
        <DemoSurface>
          <ButtonGroup>
            <Button variant="outline">Day</Button>
            <Button variant="outline">Week</Button>
            <Button variant="outline">Month</Button>
          </ButtonGroup>
        </DemoSurface>
      )
    case "carousel":
      return (
        <DemoSurface>
          <Carousel className="mx-auto w-full max-w-sm">
            <CarouselContent>
              {[1, 2, 3].map((item) => (
                <CarouselItem key={item}>
                  <div className="flex aspect-video items-center justify-center rounded-md border bg-muted text-sm">
                    Slide {item}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </DemoSurface>
      )
    case "collapsible":
      return (
        <DemoSurface>
          <Collapsible>
            <CollapsibleTrigger asChild><Button variant="outline">Toggle details</Button></CollapsibleTrigger>
            <CollapsibleContent className="mt-3 rounded-md border p-3 text-sm">
              Collapsible content keeps dense interfaces compact.
            </CollapsibleContent>
          </Collapsible>
        </DemoSurface>
      )
    case "command":
      return (
        <Command className="rounded-lg border">
          <CommandInput placeholder="Search commands" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem><CommandIcon /> Open dashboard</CommandItem>
              <CommandItem><Settings /> Open settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )
    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-32 items-center justify-center rounded-md border border-dashed text-sm">
            Right click this area
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Duplicate</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )
    case "dialog":
      return (
        <DemoSurface>
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>Update workspace profile details.</DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </DemoSurface>
      )
    case "direction":
      return (
        <DirectionProvider dir="rtl">
          <DemoSurface>
            <p className="text-sm">اتجاه النص من اليمين إلى اليسار</p>
          </DemoSurface>
        </DirectionProvider>
      )
    case "drawer":
      return (
        <DemoSurface>
          <Drawer>
            <DrawerTrigger asChild><Button variant="outline">Open drawer</Button></DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Drawer</DrawerTitle>
                <DrawerDescription>Secondary workflow surface.</DrawerDescription>
              </DrawerHeader>
            </DrawerContent>
          </Drawer>
        </DemoSurface>
      )
    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Open menu</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Export</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    case "empty":
      return (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><FileText /></EmptyMedia>
            <EmptyTitle>No reports</EmptyTitle>
            <EmptyDescription>Create a report to see it here.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button variant="outline">Create report</Button></EmptyContent>
        </Empty>
      )
    case "field":
      return (
        <FieldSet>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-email">Email</FieldLabel>
              <Input id="field-email" placeholder="team@example.com" />
              <FieldDescription>Used for weekly reports.</FieldDescription>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="field-alerts" />
              <FieldContent>
                <FieldLabel htmlFor="field-alerts">Send alerts</FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
        </FieldSet>
      )
    case "hover-card":
      return (
        <HoverCard>
          <HoverCardTrigger asChild><Button variant="link">Hover card</Button></HoverCardTrigger>
          <HoverCardContent>
            <p className="text-sm">Rich contextual content on hover.</p>
          </HoverCardContent>
        </HoverCard>
      )
    case "input-group":
      return (
        <InputGroup className="max-w-sm">
          <InputGroupAddon><Mail className="size-4" /></InputGroupAddon>
          <InputGroupInput placeholder="Email address" />
        </InputGroup>
      )
    case "input-otp":
      return (
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <InputOTPSlot index={index} key={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      )
    case "item":
      return (
        <ItemGroup>
          <Item variant="outline">
            <ItemMedia variant="icon"><CreditCard /></ItemMedia>
            <ItemContent>
              <ItemTitle>Billing sync</ItemTitle>
              <ItemDescription>Updated 12 minutes ago</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      )
    case "kbd":
      return (
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      )
    case "menubar":
      return (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New report</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Export</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      )
    case "native-select":
      return (
        <NativeSelect defaultValue="week">
          <NativeSelectOption value="day">Day</NativeSelectOption>
          <NativeSelectOption value="week">Week</NativeSelectOption>
          <NativeSelectOption value="month">Month</NativeSelectOption>
        </NativeSelect>
      )
    case "navigation-menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="/components/charts">Charts</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )
    case "pagination":
      return (
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious /></PaginationItem>
            <PaginationItem><PaginationLink isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink>2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext /></PaginationItem>
          </PaginationContent>
        </Pagination>
      )
    case "popover":
      return (
        <Popover>
          <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
          <PopoverContent><p className="text-sm">Popover content.</p></PopoverContent>
        </Popover>
      )
    case "progress":
      return <Progress className="max-w-sm" value={62} />
    case "radio-group":
      return (
        <RadioGroup defaultValue="weekly">
          <div className="flex items-center gap-2"><RadioGroupItem id="daily" value="daily" /><Label htmlFor="daily">Daily</Label></div>
          <div className="flex items-center gap-2"><RadioGroupItem id="weekly" value="weekly" /><Label htmlFor="weekly">Weekly</Label></div>
        </RadioGroup>
      )
    case "resizable":
      return (
        <ResizablePanelGroup className="min-h-40 rounded-md border" orientation="horizontal">
          <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center text-sm">One</div></ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center text-sm">Two</div></ResizablePanel>
        </ResizablePanelGroup>
      )
    case "scroll-area":
      return (
        <ScrollArea className="h-36 w-72 rounded-md border p-3">
          {Array.from({ length: 12 }).map((_, index) => (
            <p className="py-1 text-sm" key={index}>Activity item {index + 1}</p>
          ))}
        </ScrollArea>
      )
    case "select":
      return (
        <Select defaultValue="weekly">
          <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
          </SelectContent>
        </Select>
      )
    case "separator":
      return (
        <DemoSurface>
          <p className="text-sm">Before</p>
          <Separator className="my-3" />
          <p className="text-sm">After</p>
        </DemoSurface>
      )
    case "sheet":
      return (
        <Sheet>
          <SheetTrigger asChild><Button variant="outline">Open sheet</Button></SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet</SheetTitle>
              <SheetDescription>Side panel for secondary tasks.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      )
    case "sidebar":
      return (
        <SidebarProvider>
          <div className="h-72 overflow-hidden rounded-md border">
            <Sidebar>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Components</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      <SidebarMenuItem>
                        <SidebarMenuButton><Component /> Catalog</SidebarMenuButton>
                      </SidebarMenuItem>
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
          </div>
        </SidebarProvider>
      )
    case "skeleton":
      return (
        <div className="space-y-3">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-20 w-full max-w-sm" />
        </div>
      )
    case "slider":
      return <Slider className="max-w-sm" defaultValue={[45]} max={100} />
    case "sonner":
      return (
        <Button
          type="button"
          onClick={() => toast.success("Report saved")}
        >
          Show toast
        </Button>
      )
    case "spinner":
      return <Spinner className="size-6" />
    case "switch":
      return (
        <div className="flex items-center gap-2">
          <Switch id="demo-switch" defaultChecked />
          <Label htmlFor="demo-switch">Enabled</Label>
        </div>
      )
    case "tabs":
      return (
        <Tabs defaultValue="overview" className="w-full max-w-md">
          <TabsList><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger></TabsList>
          <TabsContent value="overview">Overview content</TabsContent>
          <TabsContent value="settings">Settings content</TabsContent>
        </Tabs>
      )
    case "textarea":
      return <Textarea className="max-w-sm" placeholder="Write a note" />
    case "toggle":
      return <Toggle aria-label="Toggle notifications"><Bell className="size-4" /></Toggle>
    case "toggle-group":
      return (
        <ToggleGroup type="single">
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      )
    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger>
          <TooltipContent>Tooltip content</TooltipContent>
        </Tooltip>
      )
    case "typography":
      return (
        <div className="space-y-3">
          <TypographyH1>Typography H1</TypographyH1>
          <TypographyH2>Typography H2</TypographyH2>
          <TypographyP>Readable body copy with normal rhythm and spacing.</TypographyP>
          <TypographyMuted>Muted helper copy.</TypographyMuted>
        </div>
      )
    case "combobox":
      return <InstalledNote title="Combobox" />
    default:
      return <InstalledNote title={title} />
  }
}

export { ComponentDemo }
