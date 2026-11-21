'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen, ClipboardCheck, Compass, Flame, Layers, PlayCircle, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { EmptyState, LevelBadge, Panel, UserAvatar } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { StatCard } from '@/components/common/stat-card'
import { ProgressAreaChart, ProgressRing } from '@/components/charts/charts'
import { careerMap } from '@/lib/data/careers'
import { computeStudentStats, weeklyProgressSeries } from '@/lib/stats'
import { useAppStore } from '@/lib/store'
import { ActivityList } from './activity-list'

function greeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export function StudentDashboard() {
  const { user, data } = useAppStore()
  if (!user) return null
  const stats = computeStudentStats(data)
  const firstName = user.name.split(' ')[0]

  const nextModules = stats.selected
    .map((id) => {
      const career = careerMap[id]
      const next = career.modules.find((m) => !data.completedModules.includes(m.id))
      return next ? { career, module: next, slot: id === data.primaryCareer ? 'Primary' : 'Exploration' } : null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-6 shadow-xs md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{greeting()},</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground text-balance">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground text-pretty">
            {stats.selected.length
              ? `You have completed ${stats.modulesDone} of ${stats.modulesTotal} modules across your career paths. Keep up the momentum!`
              : 'Start by choosing a primary and an exploration career path.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href={stats.selected.length ? '/roadmap' : '/careers'}>
              {stats.selected.length ? 'Continue learning' : 'Explore careers'}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/ai-practice">AI Practice</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Target} label="Overall progress" value={`${stats.overall}%`} hint={`${stats.modulesDone}/${stats.modulesTotal} modules`} />
        <StatCard icon={Layers} label="Skills completed" value={stats.skillsCompleted.length} hint="Across selected paths" tone="accent" />
        <StatCard icon={ClipboardCheck} label="Assessments" value={stats.assessmentsCompleted} hint={`Avg. score ${stats.avgScore}%`} tone="success" />
        <StatCard icon={Flame} label="Learning streak" value={`${stats.streak} days`} hint="Stay active daily" tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Student profile" className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <UserAvatar name={user.name} className="size-12 text-base" />
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground">Roll no.</dt>
              <dd className="font-medium text-foreground">{user.rollNo ?? '—'}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Class</dt>
              <dd className="font-medium text-foreground">{user.className}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">Institution</dt>
              <dd className="font-medium text-foreground">{user.institution}</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-center justify-center border-t pt-5">
            <ProgressRing value={stats.overall} label="Overall learning progress" />
          </div>
        </Panel>

        <Panel
          title="Selected career paths"
          className="lg:col-span-2"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link href="/my-paths">Manage</Link>
            </Button>
          }
        >
          {stats.perCareer.length ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {stats.perCareer.map((p) => (
                <li key={p.id} className="rounded-lg border p-4">
                  <div className="flex items-start gap-3">
                    <CareerIcon id={p.id} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        {p.id === data.primaryCareer ? 'Primary path' : 'Exploration path'}
                      </p>
                      <p className="truncate font-medium text-foreground">{p.career.title}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {p.done}/{p.total} modules
                    </span>
                    <span className="font-medium text-foreground">{p.percent}%</span>
                  </div>
                  <ProgressBar value={p.percent} className="mt-2" label={`${p.career.title} progress`} tone={p.id === data.primaryCareer ? 'primary' : 'accent'} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={Compass}
              title="No career paths selected"
              description="Pick one primary and one exploration path to unlock your personalized roadmap."
              action={
                <Button asChild>
                  <Link href="/careers">Explore careers</Link>
                </Button>
              }
            />
          )}
          {stats.perCareer.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-foreground">Progress over time</h3>
              <ProgressAreaChart data={weeklyProgressSeries(data)} xKey="week" yKey="progress" height={200} label="Career path completion" />
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Continue learning" description="Your next module in each path" className="lg:col-span-2">
          {nextModules.length ? (
            <ul className="flex flex-col gap-3">
              {nextModules.map(({ career, module, slot }) => (
                <li key={module.id} className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center">
                  <CareerIcon id={career.id} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-foreground">{module.title}</p>
                      <LevelBadge level={module.level} />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {career.shortTitle} · {slot} · {module.duration}
                    </p>
                  </div>
                  <Button asChild size="sm" variant="secondary">
                    <Link href={`/roadmap?career=${career.id}#${module.id}`}>
                      <PlayCircle aria-hidden="true" />
                      Resume
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <BookOpen className="size-5 text-primary" aria-hidden="true" />
              {stats.selected.length ? 'All modules completed — fantastic work!' : 'Select a career path to see your next modules.'}
            </div>
          )}
        </Panel>

        <Panel title="Recent activity">
          <ActivityList items={data.activity} limit={5} />
        </Panel>
      </div>
    </div>
  )
}
