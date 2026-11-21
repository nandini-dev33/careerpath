import { cn } from '@/lib/utils'

export function ProgressBar({
  value,
  label,
  className,
  tone = 'primary',
  size = 'md',
}: {
  value: number
  label?: string
  className?: string
  tone?: 'primary' | 'accent' | 'success' | 'warning' | 'destructive'
  size?: 'sm' | 'md'
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progress'}
      className={cn('w-full overflow-hidden rounded-full bg-muted', size === 'sm' ? 'h-1.5' : 'h-2.5', className)}
    >
      <div
        className={cn(
          'h-full rounded-full transition-[width] duration-500',
          tone === 'primary' && 'bg-primary',
          tone === 'accent' && 'bg-chart-2',
          tone === 'success' && 'bg-success',
          tone === 'warning' && 'bg-warning',
          tone === 'destructive' && 'bg-destructive',
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
