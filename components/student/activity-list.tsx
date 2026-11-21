import { CheckCircle2, ClipboardCheck, Compass, Sparkles, UserRound } from 'lucide-react'
import type { ActivityItem } from '@/lib/types'
import { formatRelative } from '@/lib/stats'

const iconFor = {
  module: CheckCircle2,
  assessment: ClipboardCheck,
  career: Compass,
  'ai-practice': Sparkles,
  profile: UserRound,
} as const

export function ActivityList({ items, limit = 6 }: { items: ActivityItem[]; limit?: number }) {
  if (!items.length) return <p className="text-sm text-muted-foreground">No activity yet. Complete a module or take an assessment to get started.</p>
  return (
    <ol className="flex flex-col gap-4">
      {items.slice(0, limit).map((item) => {
        const Icon = iconFor[item.type]
        return (
          <li key={item.id} className="flex items-start gap-3">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary" aria-hidden="true">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-foreground">{item.text}</p>
              <p className="text-xs text-muted-foreground">{formatRelative(item.date)}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
