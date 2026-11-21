import { BarChart3, Brain, Cloud, Code2, PenTool, ShieldCheck, type LucideIcon } from 'lucide-react'
import type { CareerId } from '@/lib/types'
import { cn } from '@/lib/utils'

const icons: Record<CareerId, LucideIcon> = {
  'ai-ml': Brain,
  'data-science': BarChart3,
  'web-dev': Code2,
  cybersecurity: ShieldCheck,
  cloud: Cloud,
  'ui-ux': PenTool,
}

export function CareerIcon({ id, className, size = 'md' }: { id: CareerId; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const Icon = icons[id]
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-lg bg-secondary text-primary',
        size === 'sm' && 'size-8',
        size === 'md' && 'size-10',
        size === 'lg' && 'size-12',
        className,
      )}
      aria-hidden="true"
    >
      <Icon className={size === 'lg' ? 'size-6' : size === 'sm' ? 'size-4' : 'size-5'} />
    </span>
  )
}
