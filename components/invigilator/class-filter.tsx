'use client'

import { classGroups } from '@/lib/data/classes'
import { cn } from '@/lib/utils'

export type ClassFilterValue = 'all' | string

export function ClassFilter({ value, onChange }: { value: ClassFilterValue; onChange: (v: ClassFilterValue) => void }) {
  const options = [{ id: 'all', name: 'All classes' }, ...classGroups]
  return (
    <div role="radiogroup" aria-label="Filter by class" className="inline-flex flex-wrap gap-1 rounded-lg bg-muted p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
            value === o.id ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.name}
        </button>
      ))}
    </div>
  )
}
