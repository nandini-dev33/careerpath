import { GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'flex size-9 items-center justify-center rounded-lg',
          inverted ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'bg-primary text-primary-foreground',
        )}
      >
        <GraduationCap className="size-5" />
      </span>
      <span className={cn('text-lg font-semibold tracking-tight', inverted ? 'text-white' : 'text-foreground')}>
        CareerPath
      </span>
    </span>
  )
}
