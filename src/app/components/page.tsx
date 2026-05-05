import Link from "next/link"
import { Component } from "lucide-react"

import { componentEntries } from "@/components/component-catalog"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ComponentsPage() {
  return (
    <div className="space-y-5">
      <header className="rounded-xl border bg-card p-4 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-normal">Components</h1>
        <p className="text-sm text-muted-foreground">
          The complete shadcn component catalog for this workspace.
        </p>
      </header>

      <section className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {componentEntries.map((entry) => (
          <Link href={`/components/${entry.slug}`} key={entry.slug}>
            <Card className="h-full transition-colors hover:bg-muted/40">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="flex items-center gap-2">
                    <Component className="palette-icon size-4" aria-hidden="true" />
                    {entry.title}
                  </CardTitle>
                  {entry.status !== "installed" && (
                    <Badge variant="outline">{entry.status}</Badge>
                  )}
                </div>
                <CardDescription>{entry.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="text-sm font-medium text-muted-foreground">
                  Open component
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  )
}
