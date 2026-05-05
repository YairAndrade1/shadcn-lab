import { notFound } from "next/navigation"

import { componentEntries } from "@/components/component-catalog"
import { ComponentDemo } from "@/components/component-demo"
import { Badge } from "@/components/ui/badge"

export function generateStaticParams() {
  return componentEntries.map((entry) => ({
    slug: entry.slug,
  }))
}

export default async function ComponentRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const entry = componentEntries.find((item) => item.slug === slug)

  if (!entry) {
    notFound()
  }

  return (
    <div className="space-y-5">
      <header className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal">{entry.title}</h1>
            <p className="text-sm text-muted-foreground">{entry.description}</p>
          </div>
          {entry.status !== "installed" && (
            <Badge variant="outline">{entry.status}</Badge>
          )}
        </div>
      </header>
      <ComponentDemo slug={entry.slug} title={entry.title} />
    </div>
  )
}
