import { CheckCircle2, FileText, UploadCloud } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"

function FileUploadCard() {
  return (
    <Card id="components-upload" className="scroll-mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UploadCloud className="size-4" aria-hidden="true" />
          Upload report
        </CardTitle>
        <CardDescription>CSV, XLSX, or PDF up to 10MB</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Label
          htmlFor="report-upload"
          className="flex min-h-36 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-background p-5 text-center transition-colors hover:bg-muted/50"
        >
          <span className="flex size-10 items-center justify-center rounded-md border bg-background">
            <UploadCloud className="palette-icon size-5 text-muted-foreground" aria-hidden="true" />
          </span>
          <span className="space-y-1">
            <span className="block font-medium">Choose a file or drag it here</span>
            <span className="block text-sm text-muted-foreground">
              Local picker only in this demo
            </span>
          </span>
          <input id="report-upload" name="reportUpload" type="file" className="sr-only" />
        </Label>

        <div className="flex items-center justify-between gap-3 rounded-md border bg-background p-3">
          <div className="flex items-center gap-3">
            <FileText className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
            <div>
              <p className="font-medium">may-report.csv</p>
              <p className="text-sm text-muted-foreground">2.4 MB ready</p>
            </div>
          </div>
          <CheckCircle2 className="palette-icon size-4 text-muted-foreground" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  )
}

export { FileUploadCard }
