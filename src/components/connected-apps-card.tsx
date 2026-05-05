"use client"

import Image from "next/image"
import type { CSSProperties } from "react"

import { useIconColorMode } from "@/components/icon-color-mode"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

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

const connectedApps = [
  {
    name: "GitHub",
    status: "Synced",
    icon: "/brand-icons/github.svg",
    mask: "/brand-icons/github-mask.svg",
    tone: "success" as const,
  },
  {
    name: "Notion",
    status: "12 pages",
    icon: "/brand-icons/notion.svg",
    mask: "/brand-icons/notion-mask.svg",
    tone: "info" as const,
  },
  {
    name: "Slack",
    status: "4 alerts",
    icon: "/brand-icons/slack.svg",
    mask: "/brand-icons/slack-mask.svg",
    tone: "warning" as const,
  },
  {
    name: "Figma",
    status: "3 files",
    icon: "/brand-icons/figma.svg",
    mask: "/brand-icons/figma-mask.svg",
    tone: "info" as const,
  },
  {
    name: "Linear",
    status: "8 issues",
    icon: "/brand-icons/linear.svg",
    mask: "/brand-icons/linear-mask.svg",
    tone: "danger" as const,
  },
]

function ConnectedAppsCard() {
  const iconColorMode = useIconColorMode()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Connected apps</CardTitle>
        <CardDescription>Popular workspace integrations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {connectedApps.map((app) => (
            <div
              key={app.name}
              className="flex items-center justify-between gap-3 rounded-md border bg-background p-3"
              style={signalStyles[app.tone]}
            >
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-md border bg-white">
                  {iconColorMode === "original" ? (
                    <Image
                      src={app.icon}
                      alt={`${app.name} logo`}
                      width={20}
                      height={20}
                      className="size-5 object-contain"
                    />
                  ) : (
                    <span
                      aria-label={`${app.name} logo`}
                      className="brand-icon size-5"
                      role="img"
                      style={
                        {
                          "--brand-color": "var(--signal-color, var(--primary))",
                          "--brand-icon": `url(${app.mask})`,
                        } as CSSProperties & Record<`--${string}`, string>
                      }
                    />
                  )}
                </div>
                <span className="font-medium">{app.name}</span>
              </div>
              <Badge
                className="signal-badge"
                style={signalBadgeStyles[app.tone]}
                variant="outline"
              >
                {app.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export { ConnectedAppsCard }
