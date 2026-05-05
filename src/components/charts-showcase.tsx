import { Activity, Share2, TrendingUp } from "lucide-react"

import {
  DashboardAreaChart,
  DashboardBarChart,
  DashboardChannelMixChart,
  DashboardForecastChart,
  DashboardHorizontalBarChart,
  DashboardLineChart,
  DashboardPieChart,
  DashboardRadarChart,
  DashboardRadialChart,
} from "@/components/dashboard-charts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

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

const qualityData = [
  { label: "Speed", value: 86 },
  { label: "Reliability", value: 78 },
  { label: "Adoption", value: 72 },
  { label: "Support", value: 64 },
  { label: "Quality", value: 81 },
  { label: "Retention", value: 69 },
]

const radialData = [
  { fill: "var(--chart-channel-1, var(--primary))", label: "Search", value: 72 },
  { fill: "var(--chart-channel-2, var(--primary))", label: "Direct", value: 58 },
  { fill: "var(--chart-channel-3, var(--primary))", label: "Social", value: 46 },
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

function ChartsShowcase() {
  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="palette-icon size-4" aria-hidden="true" />
            Traffic
          </CardTitle>
          <CardDescription>Line chart with Recharts</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardLineChart data={trafficData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="palette-icon size-4" aria-hidden="true" />
            Revenue bars
          </CardTitle>
          <CardDescription>Vertical bar chart</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardBarChart data={revenueData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="palette-icon size-4" aria-hidden="true" />
            Area trend
          </CardTitle>
          <CardDescription>Area chart with the curve filled underneath</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardAreaChart data={trafficData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="palette-icon size-4" aria-hidden="true" />
            Horizontal bars
          </CardTitle>
          <CardDescription>Horizontal bar comparison</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardHorizontalBarChart data={channelData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="palette-icon size-4" aria-hidden="true" />
            Pie distribution
          </CardTitle>
          <CardDescription>Lead source share by channel</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardPieChart data={channelData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="palette-icon size-4" aria-hidden="true" />
            Radar score
          </CardTitle>
          <CardDescription>Capability score across six dimensions</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardRadarChart data={qualityData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="palette-icon size-4" aria-hidden="true" />
            Radial progress
          </CardTitle>
          <CardDescription>Concentric radial bar chart</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardRadialChart data={radialData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="palette-icon size-4" aria-hidden="true" />
            Acquisition mix
          </CardTitle>
          <CardDescription>Stacked area contribution</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardChannelMixChart data={channelMixData} />
        </CardContent>
      </Card>

      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="palette-icon size-4" aria-hidden="true" />
            Forecast
          </CardTitle>
          <CardDescription>Composed chart with actuals, forecast, and target</CardDescription>
        </CardHeader>
        <CardContent>
          <DashboardForecastChart data={forecastData} />
        </CardContent>
      </Card>
    </div>
  )
}

export { ChartsShowcase }
