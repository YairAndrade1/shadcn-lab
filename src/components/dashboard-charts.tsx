"use client"

import { type ReactNode, useSyncExternalStore } from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

export type ChartPoint = {
  label: string
  value: number
}

export type ForecastPoint = {
  actual?: number
  forecast?: number
  label: string
  target: number
}

export type ChannelMixPoint = {
  direct: number
  label: string
  referral: number
  search: number
  social: number
}

export type RadarPoint = {
  label: string
  value: number
}

export type RadialPoint = {
  fill: string
  label: string
  value: number
}

const axisStyle = {
  fill: "var(--muted-foreground)",
  fontSize: 12,
}

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  color: "var(--popover-foreground)",
}

const channelColors = [
  "var(--chart-channel-1, var(--primary))",
  "var(--chart-channel-2, var(--primary))",
  "var(--chart-channel-3, var(--primary))",
  "var(--chart-channel-4, var(--primary))",
]

const channelMixKeys: Array<{
  color: string
  key: keyof Omit<ChannelMixPoint, "label">
  name: string
}> = [
  { color: "var(--chart-channel-1, var(--primary))", key: "search", name: "Search" },
  { color: "var(--chart-channel-2, var(--primary))", key: "direct", name: "Direct" },
  { color: "var(--chart-channel-3, var(--primary))", key: "social", name: "Social" },
  { color: "var(--chart-channel-4, var(--primary))", key: "referral", name: "Referral" },
]

function subscribe() {
  return () => {}
}

function getClientSnapshot() {
  return true
}

function getServerSnapshot() {
  return false
}

function ChartFrame({
  children,
  className = "h-52",
  label,
}: {
  children: ReactNode
  className?: string
  label: string
}) {
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )

  return (
    <div className={`${className} min-w-0 overflow-hidden w-full`} aria-label={label}>
      {mounted ? children : <div className="h-full rounded-md bg-muted" />}
    </div>
  )
}

function DashboardBarChart({ data }: { data: ChartPoint[] }) {
  return (
    <ChartFrame label="Revenue chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={axisStyle} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
          <Bar dataKey="value" fill="var(--chart-revenue, var(--primary))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardLineChart({ data }: { data: ChartPoint[] }) {
  return (
    <ChartFrame label="Traffic chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={axisStyle} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line
            dataKey="value"
            dot={false}
            stroke="var(--chart-traffic, var(--primary))"
            strokeLinecap="round"
            strokeWidth={3}
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardAreaChart({ data }: { data: ChartPoint[] }) {
  return (
    <ChartFrame label="Area chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={axisStyle} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            dataKey="value"
            fill="var(--chart-traffic, var(--primary))"
            fillOpacity={0.22}
            stroke="var(--chart-traffic, var(--primary))"
            strokeLinecap="round"
            strokeWidth={2.5}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardHorizontalBarChart({ data }: { data: ChartPoint[] }) {
  return (
    <ChartFrame className="h-44" label="Channel chart">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 16, left: 16, bottom: 0 }}
        >
          <CartesianGrid horizontal={false} stroke="var(--border)" />
          <XAxis axisLine={false} hide tickLine={false} type="number" />
          <YAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
            type="category"
            width={72}
          />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={entry.label}
                fill={channelColors[index % channelColors.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardPieChart({ data }: { data: ChartPoint[] }) {
  return (
    <ChartFrame label="Pie chart">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip contentStyle={tooltipStyle} />
          <Pie
            cx="50%"
            cy="50%"
            data={data}
            dataKey="value"
            innerRadius={46}
            nameKey="label"
            outerRadius={82}
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.label}
                fill={channelColors[index % channelColors.length]}
              />
            ))}
          </Pie>
          <Legend
            iconSize={8}
            wrapperStyle={{
              color: "var(--muted-foreground)",
              fontSize: 12,
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardRadarChart({ data }: { data: RadarPoint[] }) {
  return (
    <ChartFrame label="Radar chart">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius={78}>
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis dataKey="label" tick={axisStyle} />
          <PolarRadiusAxis axisLine={false} tick={false} tickCount={4} />
          <Tooltip contentStyle={tooltipStyle} />
          <Radar
            dataKey="value"
            fill="var(--chart-forecast, var(--chart-traffic, var(--primary)))"
            fillOpacity={0.24}
            name="Score"
            stroke="var(--chart-forecast, var(--chart-traffic, var(--primary)))"
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardRadialChart({ data }: { data: RadialPoint[] }) {
  return (
    <ChartFrame label="Radial chart">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          barSize={12}
          cx="50%"
          cy="50%"
          data={data}
          endAngle={-270}
          innerRadius={36}
          outerRadius={92}
          startAngle={90}
        >
          <Tooltip contentStyle={tooltipStyle} />
          <RadialBar background cornerRadius={8} dataKey="value" />
          <Legend
            iconSize={8}
            wrapperStyle={{
              color: "var(--muted-foreground)",
              fontSize: 12,
            }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardForecastChart({ data }: { data: ForecastPoint[] }) {
  return (
    <ChartFrame className="h-72" label="Forecast chart">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={axisStyle} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--muted)" }} />
          <Legend
            iconSize={8}
            wrapperStyle={{
              color: "var(--muted-foreground)",
              fontSize: 12,
              paddingTop: 8,
            }}
          />
          <Bar
            dataKey="actual"
            fill="var(--chart-revenue, var(--primary))"
            name="Actual"
            radius={[4, 4, 0, 0]}
          />
          <Area
            dataKey="forecast"
            fill="var(--chart-forecast, var(--chart-traffic, var(--primary)))"
            fillOpacity={0.22}
            name="Forecast"
            stroke="var(--chart-forecast, var(--chart-traffic, var(--primary)))"
            strokeDasharray="4 4"
            strokeWidth={2}
            type="monotone"
          />
          <Line
            dataKey="target"
            dot={false}
            name="Target"
            stroke="var(--chart-target, var(--muted-foreground))"
            strokeLinecap="round"
            strokeWidth={2}
            type="monotone"
          />
          <ReferenceLine
            stroke="var(--border)"
            strokeDasharray="3 3"
            y={70}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardChannelMixChart({ data }: { data: ChannelMixPoint[] }) {
  return (
    <ChartFrame className="h-72" label="Acquisition mix chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis
            axisLine={false}
            dataKey="label"
            tick={axisStyle}
            tickLine={false}
          />
          <YAxis axisLine={false} tick={axisStyle} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend
            iconSize={8}
            wrapperStyle={{
              color: "var(--muted-foreground)",
              fontSize: 12,
              paddingTop: 8,
            }}
          />
          {channelMixKeys.map((item) => (
            <Area
              dataKey={item.key}
              fill={item.color}
              fillOpacity={0.64}
              key={item.key}
              name={item.name}
              stackId="channels"
              stroke={item.color}
              strokeWidth={1.5}
              type="monotone"
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

function DashboardKpiAreaChart({
  color = "var(--primary)",
  data,
  label,
}: {
  color?: string
  data: number[]
  label: string
}) {
  const chartData = data.map((value, index) => ({
    label: `${index + 1}`,
    value,
  }))

  return (
    <ChartFrame className="h-8" label={`${label} trend`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <Area
            dataKey="value"
            fillOpacity={0.28}
            fill={color}
            stroke={color}
            strokeWidth={2}
            type="monotone"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartFrame>
  )
}

export {
  DashboardAreaChart,
  DashboardBarChart,
  DashboardChannelMixChart,
  DashboardForecastChart,
  DashboardHorizontalBarChart,
  DashboardKpiAreaChart,
  DashboardLineChart,
  DashboardPieChart,
  DashboardRadarChart,
  DashboardRadialChart,
}
