'use client'

import { GraduationCap, UserCheck } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Role } from '@/lib/types'
import { cn } from '@/lib/utils'

export function RoleToggle({ value, onChange }: { value: Role; onChange: (r: Role) => void }) {
  const options: { value: Role; label: string; hint: string; icon: typeof GraduationCap }[] = [
    { value: 'student', label: 'Student', hint: 'Learn & track progress', icon: GraduationCap },
    { value: 'invigilator', label: 'Invigilator', hint: 'Monitor your classes', icon: UserCheck },
  ]
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-foreground">I am a</legend>
      <div className="grid grid-cols-2 gap-3" role="radiogroup">
        {options.map((o) => {
          const active = value === o.value
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.value)}
              className={cn(
                'flex items-start gap-3 rounded-lg border p-3 text-left transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active ? 'border-primary bg-secondary' : 'bg-card hover:bg-muted',
              )}
            >
              <o.icon className={cn('mt-0.5 size-5', active ? 'text-primary' : 'text-muted-foreground')} aria-hidden="true" />
              <span>
                <span className="block text-sm font-medium text-foreground">{o.label}</span>
                <span className="block text-xs text-muted-foreground">{o.hint}</span>
              </span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Field({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-10"
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function FormAlert({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
      {message}
    </p>
  )
}

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
