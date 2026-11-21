'use client'

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const axis = { fontSize: 12, fill: 'var(--muted-foreground)' }
const tooltipStyle = {
  contentStyle: {
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--card)',
    fontSize: 12,
    boxShadow: '0 4px 12px rgb(0 0 0 / 0.06)',
  },
  labelStyle: { color: 'var(--foreground)', fontWeight: 600 },
}

export function ProgressAreaChart({
  data,
  xKey,
  yKey,
  height = 240,
  label = 'Progress',
}: {
  data: Record<string, string | number>[]
  xKey: string
  yKey: string
  height?: number
  label?: string
}) {
  return (
    <div style={{ height }} role="img" aria-label={`${label} trend chart`}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id={`fill-${yKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.25} />
              <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} tick={axis} tickLine={false} axisLine={false} />
          <YAxis tick={axis} tickLine={false} axisLine={false} domain={[0, 100]} unit="%" />
          <Tooltip {...tooltipStyle} formatter={(v) => [`${v}%`, label]} />
          <Area type="monotone" dataKey={yKey} stroke="var(--chart-1)" strokeWidth={2} fill={`url(#fill-${yKey})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ScoreBarChart({
  data,
  xKey,
  bars,
  height = 240,
  label = 'Scores',
}: {
  data: Record<string, string | number>[]
  xKey: string
  bars: { key: string; name: string; color: string }[]
  height?: number
  label?: string
}) {
  return (
    <div style={{ height }} role="img" aria-label={`${label} bar chart`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis dataKey={xKey} tick={axis} tickLine={false} axisLine={false} interval={0} />
          <YAxis tick={axis} tickLine={false} axisLine={false} domain={[0, 100]} unit="%" />
          <Tooltip {...tooltipStyle} cursor={{ fill: 'var(--muted)' }} formatter={(v, n) => [`${v}%`, n]} />
          {bars.map((b) => (
            <Bar key={b.key} dataKey={b.key} name={b.name} fill={b.color} radius={[4, 4, 0, 0]} maxBarSize={36} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function DonutChart({
  data,
  height = 200,
  label,
}: {
  data: { name: string; value: number; color: string }[]
  height?: number
  label: string
}) {
  return (
    <div style={{ height }} role="img" aria-label={label}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="90%" paddingAngle={2} stroke="none">
            {data.map((d) => (
              <Cell key={d.name} fill={d.color} />
            ))}
          </Pie>
          <Tooltip {...tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function ProgressRing({ value, size = 120, label }: { value: number; size?: number; label: string }) {
  const stroke = 10
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${pct}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span className="absolute text-center">
        <span className="block text-2xl font-semibold text-foreground">{pct}%</span>
        <span className="block text-[11px] text-muted-foreground">complete</span>
      </span>
    </div>
  )
}
