import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = 'primary',
}: {
  icon: LucideIcon
  label: string
  value: React.ReactNode
  hint?: string
  tone?: 'primary' | 'accent' | 'success' | 'warning' | 'destructive'
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border bg-card p-5 shadow-xs">
      <span
        aria-hidden="true"
        className={cn(
          'flex size-10 shrink-0 items-center justify-center rounded-lg',
          tone === 'primary' && 'bg-secondary text-primary',
          tone === 'accent' && 'bg-accent text-accent-foreground',
          tone === 'success' && 'bg-success/10 text-success',
          tone === 'warning' && 'bg-warning/15 text-[oklch(0.5_0.13_60)]',
          tone === 'destructive' && 'bg-destructive/10 text-destructive',
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-2xl font-semibold tracking-tight text-foreground">{value}</p>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}
