'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { BookOpen, Check, ChevronDown, Clock, ExternalLink, FileText, GraduationCap, PlayCircle, Route } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { EmptyState, LevelBadge, PageHeader } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { careerMap, getCareerProgress } from '@/lib/data/careers'
import { getSelectedCareers } from '@/lib/stats'
import { useAppStore } from '@/lib/store'
import type { CareerId, Level, ResourceType, RoadmapModule } from '@/lib/types'
import { cn } from '@/lib/utils'

const resourceIcon: Record<ResourceType, typeof PlayCircle> = {
  video: PlayCircle,
  article: FileText,
  course: GraduationCap,
  docs: BookOpen,
}

function ModuleItem({ module, index, isLast, unlocked }: { module: RoadmapModule; index: number; isLast: boolean; unlocked: boolean }) {
  const { data, toggleModule } = useAppStore()
  const done = data.completedModules.includes(module.id)
  const [open, setOpen] = useState(unlocked && !done)

  return (
    <li id={module.id} className="relative flex scroll-mt-24 gap-4">
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold',
            done ? 'border-success bg-success text-white' : unlocked ? 'border-primary bg-card text-primary' : 'border-border bg-card text-muted-foreground',
          )}
          aria-hidden="true"
        >
          {done ? <Check className="size-4" /> : index + 1}
        </span>
        {!isLast && <span className={cn('w-0.5 flex-1', done ? 'bg-success' : 'bg-border')} aria-hidden="true" />}
      </div>

      <div className="mb-6 min-w-0 flex-1 rounded-xl border bg-card shadow-xs">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`${module.id}-body`}
          className="flex w-full items-start gap-3 p-4 text-left"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-foreground">{module.title}</h3>
              <LevelBadge level={module.level} />
              {done && <span className="text-xs font-medium text-success">Completed</span>}
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" aria-hidden="true" />
              {module.duration} · {module.topics.length} topics · {module.resources.length} resources
            </p>
          </div>
          <ChevronDown className={cn('mt-1 size-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden="true" />
        </button>

        {open && (
          <div id={`${module.id}-body`} className="grid gap-4 border-t p-4">
            <p className="text-sm text-muted-foreground text-pretty">{module.description}</p>
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Topics covered</h4>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {module.topics.map((t) => (
                  <li key={t} className="rounded-md border px-2 py-0.5 text-xs text-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Learning resources</h4>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {module.resources.map((r) => {
                  const Icon = resourceIcon[r.type]
                  return (
                    <li key={r.url}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-lg border p-3 text-sm transition-colors hover:border-primary hover:bg-secondary/50"
                      >
                        <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium text-foreground">{r.title}</span>
                          <span className="block text-xs capitalize text-muted-foreground">
                            {r.provider} · {r.type}
                          </span>
                        </span>
                        <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                        <span className="sr-only">(opens in new tab)</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="flex justify-end">
              <Button variant={done ? 'outline' : 'default'} onClick={() => toggleModule(module.id)}>
                <Check aria-hidden="true" />
                {done ? 'Mark as incomplete' : 'Mark as completed'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </li>
  )
}

export function Roadmap() {
  const { data } = useAppStore()
  const selected = getSelectedCareers(data)
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const requested = params.get('career') as CareerId | null
  const activeId = requested && selected.includes(requested) ? requested : selected[0]

  if (!activeId) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Learning roadmap" description="Your step-by-step plan from beginner to advanced." />
        <EmptyState
          icon={Route}
          title="No roadmap yet"
          description="Select a career path to generate a structured learning roadmap."
          action={
            <Button asChild>
              <Link href="/careers">Explore careers</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const career = careerMap[activeId]
  const progress = getCareerProgress(activeId, data.completedModules)
  const firstIncomplete = career.modules.findIndex((m) => !data.completedModules.includes(m.id))
  const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced']

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Learning roadmap" description="Work through each module and mark it complete to track your progress." />

      {selected.length > 1 && (
        <div role="tablist" aria-label="Career path" className="inline-flex w-full gap-1 rounded-lg bg-muted p-1 sm:w-auto">
          {selected.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={id === activeId}
              onClick={() => router.replace(`${pathname}?career=${id}`, { scroll: false })}
              className={cn(
                'flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors sm:flex-none',
                id === activeId ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {careerMap[id].shortTitle}
              <span className="ml-1.5 text-xs text-muted-foreground">{id === data.primaryCareer ? '(Primary)' : '(Explore)'}</span>
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <aside className="flex flex-col gap-4 lg:order-2">
          <div className="rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-3">
              <CareerIcon id={activeId} size="lg" />
              <div>
                <h2 className="font-semibold text-foreground">{career.title}</h2>
                <p className="text-sm text-muted-foreground">{career.tagline}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground text-pretty">{career.introduction}</p>
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {progress.done} of {progress.total} modules
                </span>
                <span className="font-semibold text-foreground">{progress.percent}%</span>
              </div>
              <ProgressBar value={progress.percent} className="mt-2" label="Roadmap progress" />
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-foreground">Progress by level</h3>
            <ul className="mt-4 grid gap-4">
              {levels.map((level) => {
                const mods = career.modules.filter((m) => m.level === level)
                const done = mods.filter((m) => data.completedModules.includes(m.id)).length
                const pct = mods.length ? Math.round((done / mods.length) * 100) : 0
                return (
                  <li key={level}>
                    <div className="flex items-center justify-between text-sm">
                      <LevelBadge level={level} />
                      <span className="text-muted-foreground">
                        {done}/{mods.length}
                      </span>
                    </div>
                    <ProgressBar value={pct} className="mt-2" size="sm" label={`${level} progress`} tone="accent" />
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-foreground">Required skills</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {career.skills.map((s) => (
                <li key={s} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-primary">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="lg:order-1 lg:col-span-2" aria-label={`${career.title} modules`}>
          <p className="mb-4 text-sm text-muted-foreground" aria-hidden="true">
            {career.modules.map((m) => m.title).join(' → ')}
          </p>
          <ol key={activeId}>
            {career.modules.map((m, i) => (
              <ModuleItem
                key={m.id}
                module={m}
                index={i}
                isLast={i === career.modules.length - 1}
                unlocked={i === firstIncomplete}
              />
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
