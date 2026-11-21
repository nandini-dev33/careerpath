'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Briefcase, Check, Compass, IndianRupee, Star, TrendingUp, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { PageHeader } from '@/components/common/page'
import { careers } from '@/lib/data/careers'
import { useAppStore } from '@/lib/store'
import type { Career } from '@/lib/types'
import { cn } from '@/lib/utils'

function SlotSummary() {
  const { data, clearCareer } = useAppStore()
  const slots = [
    { key: 'primary' as const, label: 'Primary path', id: data.primaryCareer, icon: Star },
    { key: 'exploration' as const, label: 'Exploration path', id: data.explorationCareer, icon: Compass },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {slots.map((s) => {
        const career = careers.find((c) => c.id === s.id)
        return (
          <div
            key={s.key}
            className={cn('flex items-center gap-3 rounded-xl border p-4', career ? 'bg-card shadow-xs' : 'border-dashed bg-muted/40')}
          >
            {career ? <CareerIcon id={career.id} /> : (
              <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground" aria-hidden="true">
                <s.icon className="size-5" />
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>
              <p className="truncate font-medium text-foreground">{career?.title ?? 'Not selected'}</p>
            </div>
            {career && (
              <button
                type="button"
                onClick={() => clearCareer(s.key)}
                className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">Remove {s.label}</span>
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

function CareerCard({ career, canSelect }: { career: Career; canSelect: boolean }) {
  const { data, selectCareer } = useAppStore()
  const isPrimary = data.primaryCareer === career.id
  const isExploration = data.explorationCareer === career.id
  const [expanded, setExpanded] = useState(false)

  return (
    <article
      className={cn(
        'flex flex-col rounded-xl border bg-card p-5 shadow-xs transition-shadow hover:shadow-sm',
        (isPrimary || isExploration) && 'border-primary ring-1 ring-primary',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <CareerIcon id={career.id} size="lg" />
        {(isPrimary || isExploration) && (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            <Check className="size-3" aria-hidden="true" />
            {isPrimary ? 'Primary' : 'Exploration'}
          </span>
        )}
      </div>
      <h2 className="mt-4 text-lg font-semibold text-foreground">{career.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground text-pretty">{career.description}</p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <TrendingUp className="size-3.5 text-success" aria-hidden="true" />
          Demand: <span className="font-medium text-foreground">{career.demand}</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <IndianRupee className="size-3.5 text-primary" aria-hidden="true" />
          {career.salaryRange}
        </span>
      </div>

      <div className="mt-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Required skills</h3>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {career.skills.map((s) => (
            <li key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-primary">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Career opportunities</h3>
        <ul className="mt-2 grid gap-1">
          {(expanded ? career.opportunities : career.opportunities.slice(0, 3)).map((o) => (
            <li key={o} className="flex items-center gap-2 text-sm text-foreground">
              <Briefcase className="size-3.5 text-muted-foreground" aria-hidden="true" />
              {o}
            </li>
          ))}
        </ul>
        {career.opportunities.length > 3 && (
          <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-1 text-xs font-medium text-primary hover:underline">
            {expanded ? 'Show less' : `+${career.opportunities.length - 3} more roles`}
          </button>
        )}
      </div>

      <div className="mt-auto pt-5">
        {canSelect ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={isPrimary ? 'default' : 'outline'}
              onClick={() => selectCareer('primary', career.id)}
              aria-pressed={isPrimary}
            >
              {isPrimary ? <Check aria-hidden="true" /> : <Star aria-hidden="true" />}
              Primary
            </Button>
            <Button
              variant={isExploration ? 'default' : 'outline'}
              onClick={() => selectCareer('exploration', career.id)}
              aria-pressed={isExploration}
            >
              {isExploration ? <Check aria-hidden="true" /> : <Compass aria-hidden="true" />}
              Explore
            </Button>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">{career.modules.length} roadmap modules · Beginner to Advanced</p>
        )}
      </div>
    </article>
  )
}

export function CareerExplorer() {
  const { user, data } = useAppStore()
  const isStudent = user?.role === 'student'
  const bothSelected = data.primaryCareer && data.explorationCareer

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Explore careers"
        description={
          isStudent
            ? 'Choose one primary career path to focus on and one exploration path to broaden your skills.'
            : 'Browse the career paths available to your students.'
        }
        actions={
          isStudent && bothSelected ? (
            <Button asChild>
              <Link href="/roadmap">View my roadmap</Link>
            </Button>
          ) : undefined
        }
      />
      {isStudent && <SlotSummary />}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {careers.map((c) => (
          <CareerCard key={c.id} career={c} canSelect={isStudent} />
        ))}
      </div>
    </div>
  )
}
