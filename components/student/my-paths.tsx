'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Circle, ClipboardList, Compass, Route } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { EmptyState, PageHeader } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { assessments } from '@/lib/data/assessments'
import { careerMap, getCareerProgress } from '@/lib/data/careers'
import { useAppStore } from '@/lib/store'
import type { CareerId } from '@/lib/types'

function PathCard({ id, slot }: { id: CareerId; slot: 'Primary' | 'Exploration' }) {
  const { data } = useAppStore()
  const career = careerMap[id]
  const progress = getCareerProgress(id, data.completedModules)
  const assessment = assessments.find((a) => a.careerId === id)
  const best = data.results
    .filter((r) => r.assessmentId === assessment?.id)
    .reduce((m, r) => Math.max(m, Math.round((r.score / r.total) * 100)), -1)
  const levels = (['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => {
    const mods = career.modules.filter((m) => m.level === level)
    return { level, done: mods.filter((m) => data.completedModules.includes(m.id)).length, total: mods.length }
  })

  return (
    <article className="flex flex-col rounded-xl border bg-card shadow-xs">
      <div className="flex items-start gap-4 border-b p-5">
        <CareerIcon id={id} size="lg" />
        <div className="min-w-0 flex-1">
          <span className="inline-flex rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary">{slot} path</span>
          <h2 className="mt-1 text-lg font-semibold text-foreground">{career.title}</h2>
          <p className="text-sm text-muted-foreground">{career.tagline}</p>
        </div>
      </div>
      <div className="grid gap-5 p-5">
        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Roadmap completion</span>
            <span className="font-semibold text-foreground">{progress.percent}%</span>
          </div>
          <ProgressBar value={progress.percent} className="mt-2" label={`${career.title} completion`} tone={slot === 'Primary' ? 'primary' : 'accent'} />
        </div>
        <ul className="grid grid-cols-3 gap-3">
          {levels.map((l) => (
            <li key={l.level} className="rounded-lg bg-muted/60 p-3 text-center">
              <p className="text-xs text-muted-foreground">{l.level}</p>
              <p className="mt-0.5 font-semibold text-foreground">
                {l.done}/{l.total}
              </p>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="text-sm font-medium text-foreground">Skills</h3>
          <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {career.modules.map((m) => {
              const done = data.completedModules.includes(m.id)
              return (
                <li key={m.id} className="flex items-center gap-2 text-sm">
                  {done ? (
                    <CheckCircle2 className="size-4 text-success" aria-label="Completed" />
                  ) : (
                    <Circle className="size-4 text-muted-foreground" aria-label="Not completed" />
                  )}
                  <span className={done ? 'text-foreground' : 'text-muted-foreground'}>{m.title}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3 text-sm">
          <span className="flex items-center gap-2 text-muted-foreground">
            <ClipboardList className="size-4" aria-hidden="true" />
            {assessment?.title}
          </span>
          <span className="font-medium text-foreground">{best >= 0 ? `Best ${best}%` : 'Not attempted'}</span>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap gap-2 border-t p-5">
        <Button asChild>
          <Link href={`/roadmap?career=${id}`}>
            Open roadmap
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        {assessment && (
          <Button asChild variant="outline">
            <Link href={`/assessments/${assessment.id}`}>Take assessment</Link>
          </Button>
        )}
      </div>
    </article>
  )
}

export function MyPaths() {
  const { data } = useAppStore()
  const any = data.primaryCareer || data.explorationCareer
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="My career paths"
        description="Your primary focus and exploration path, with progress at every level."
        actions={
          <Button asChild variant="outline">
            <Link href="/careers">
              <Compass aria-hidden="true" />
              Change paths
            </Link>
          </Button>
        }
      />
      {any ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {data.primaryCareer && <PathCard id={data.primaryCareer} slot="Primary" />}
          {data.explorationCareer && <PathCard id={data.explorationCareer} slot="Exploration" />}
          {!data.explorationCareer && (
            <EmptyState icon={Compass} title="Add an exploration path" description="Explore a second career to broaden your skill set." action={<Button asChild><Link href="/careers">Choose path</Link></Button>} />
          )}
          {!data.primaryCareer && (
            <EmptyState icon={Route} title="Pick a primary path" description="Your primary path is the career you want to focus on." action={<Button asChild><Link href="/careers">Choose path</Link></Button>} />
          )}
        </div>
      ) : (
        <EmptyState
          icon={Route}
          title="You haven't chosen any career paths"
          description="Select one primary and one exploration path to generate your roadmap."
          action={
            <Button asChild>
              <Link href="/careers">Explore careers</Link>
            </Button>
          }
        />
      )}
    </div>
  )
}
