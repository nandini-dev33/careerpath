'use client'

import Link from 'next/link'
import { AlertTriangle, ArrowLeft, CalendarDays, CheckCircle2, Circle, ClipboardCheck, Flame, Mail, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressAreaChart, ProgressRing, ScoreBarChart } from '@/components/charts/charts'
import { CareerIcon } from '@/components/common/career-icon'
import { Panel, UserAvatar } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { StatCard } from '@/components/common/stat-card'
import { careerMap, getCareerProgress } from '@/lib/data/careers'
import { classGroups, getStudent, getStudentAvgScore, getStudentProgress, isFallingBehind } from '@/lib/data/classes'

export function StudentDetail({ id }: { id: string }) {
  const s = getStudent(id)!
  const progress = getStudentProgress(s)
  const score = getStudentAvgScore(s)
  const behind = isFallingBehind(s)
  const cls = classGroups.find((c) => c.id === s.classId)
  const paths = [
    { id: s.primaryCareer, slot: 'Primary' },
    { id: s.explorationCareer, slot: 'Exploration' },
  ] as const
  const lastActive = new Date(s.lastActive).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/invigilator/students">
            <ArrowLeft aria-hidden="true" />
            All students
          </Link>
        </Button>
      </div>

      <section className="flex flex-col gap-5 rounded-xl border bg-card p-6 shadow-xs sm:flex-row sm:items-center">
        <UserAvatar name={s.name} className="size-16 text-xl" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold text-foreground">{s.name}</h1>
            {behind ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
                <AlertTriangle className="size-3" aria-hidden="true" />
                Falling behind
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
                <CheckCircle2 className="size-3" aria-hidden="true" />
                On track
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {s.rollNo} · {cls?.name} · {cls?.semester}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <a href={`mailto:${s.email}`} className="inline-flex items-center gap-1.5 hover:text-primary">
              <Mail className="size-4" aria-hidden="true" />
              {s.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" aria-hidden="true" />
              Last active {lastActive}
            </span>
          </div>
        </div>
        <ProgressRing value={progress} size={104} label="Overall progress" />
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={TrendingUp} label="Overall progress" value={`${progress}%`} hint={`${s.completedModules.length} modules done`} />
        <StatCard icon={ClipboardCheck} label="Avg. assessment score" value={s.assessmentScores.length ? `${score}%` : '—'} hint={`${s.assessmentScores.length} assessments`} tone="success" />
        <StatCard icon={CheckCircle2} label="Skills completed" value={s.completedModules.length} tone="accent" />
        <StatCard icon={Flame} label="Learning streak" value={`${s.streak} days`} tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {paths.map((p) => {
          const career = careerMap[p.id]
          const cp = getCareerProgress(p.id, s.completedModules)
          return (
            <Panel key={p.id} title={career.title} description={`${p.slot} path`} action={<CareerIcon id={p.id} />}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {cp.done} of {cp.total} modules
                </span>
                <span className="font-semibold text-foreground">{cp.percent}%</span>
              </div>
              <ProgressBar value={cp.percent} className="mt-2" label={`${career.shortTitle} progress`} tone={p.slot === 'Primary' ? 'primary' : 'accent'} />
              <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                {career.modules.map((m) => {
                  const done = s.completedModules.includes(m.id)
                  return (
                    <li key={m.id} className="flex items-center gap-2 text-sm">
                      {done ? <CheckCircle2 className="size-4 text-success" aria-label="Completed" /> : <Circle className="size-4 text-muted-foreground" aria-label="Not completed" />}
                      <span className={done ? 'text-foreground' : 'text-muted-foreground'}>{m.title}</span>
                    </li>
                  )
                })}
              </ul>
            </Panel>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Weekly progress" description="Overall roadmap completion">
          <ProgressAreaChart data={s.weeklyProgress.map((v, i) => ({ week: `W${i + 1}`, progress: v }))} xKey="week" yKey="progress" label={`${s.name} weekly progress`} />
        </Panel>
        <Panel title="Assessment scores">
          {s.assessmentScores.length ? (
            <ScoreBarChart
              data={s.assessmentScores.map((a) => ({ name: a.title.split(' ').slice(0, 2).join(' '), score: a.score }))}
              xKey="name"
              bars={[{ key: 'score', name: 'Score', color: 'var(--chart-1)' }]}
              label={`${s.name} assessment scores`}
            />
          ) : (
            <p className="text-sm text-muted-foreground">No assessments attempted yet.</p>
          )}
        </Panel>
      </div>
    </div>
  )
}
