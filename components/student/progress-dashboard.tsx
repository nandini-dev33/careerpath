'use client'

import { Award, BookCheck, ClipboardCheck, Flame, Lock, Medal, Rocket, Sparkles, Target, Trophy, Zap, type LucideIcon } from 'lucide-react'
import { DonutChart, ProgressAreaChart, ProgressRing, ScoreBarChart } from '@/components/charts/charts'
import { CareerIcon } from '@/components/common/career-icon'
import { PageHeader, Panel } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { StatCard } from '@/components/common/stat-card'
import { activityHeatmap, computeStudentStats, weeklyProgressSeries } from '@/lib/stats'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

interface Milestone {
  title: string
  description: string
  icon: LucideIcon
  achieved: boolean
}

export function ProgressDashboard() {
  const { data } = useAppStore()
  const stats = computeStudentStats(data)
  const series = weeklyProgressSeries(data)
  const heatmap = activityHeatmap(data.activeDays)
  const aiSessions = data.results.filter((r) => r.source === 'ai-practice').length

  const scoreData = [...data.results]
    .reverse()
    .slice(-8)
    .map((r, i) => ({ name: `#${i + 1}`, score: Math.round((r.score / r.total) * 100) }))

  const milestones: Milestone[] = [
    { title: 'Path Finder', description: 'Select your first career path', icon: Target, achieved: stats.selected.length >= 1 },
    { title: 'Explorer', description: 'Select both a primary and exploration path', icon: Rocket, achieved: stats.selected.length === 2 },
    { title: 'First Step', description: 'Complete your first module', icon: BookCheck, achieved: stats.modulesDone >= 1 },
    { title: 'Skill Builder', description: 'Complete 5 modules', icon: Zap, achieved: stats.modulesDone >= 5 },
    { title: 'Halfway There', description: 'Reach 50% overall progress', icon: Medal, achieved: stats.overall >= 50 },
    { title: 'Test Taker', description: 'Complete your first assessment', icon: ClipboardCheck, achieved: stats.assessmentsCompleted >= 1 },
    { title: 'High Achiever', description: 'Score 80% or more on any attempt', icon: Trophy, achieved: stats.bestScore >= 80 },
    { title: 'AI Learner', description: 'Finish 3 AI practice sessions', icon: Sparkles, achieved: aiSessions >= 3 },
    { title: 'On Fire', description: 'Maintain a 7-day learning streak', icon: Flame, achieved: stats.streak >= 7 },
  ]
  const achieved = milestones.filter((m) => m.achieved).length

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Progress" description="Track your growth across career paths, skills and assessments." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Target} label="Overall completion" value={`${stats.overall}%`} hint={`${stats.modulesDone}/${stats.modulesTotal} modules`} />
        <StatCard icon={BookCheck} label="Skills completed" value={stats.skillsCompleted.length} hint="Across selected paths" tone="success" />
        <StatCard icon={ClipboardCheck} label="Average score" value={`${stats.avgScore}%`} hint={`${stats.attempts} attempts`} tone="accent" />
        <StatCard icon={Flame} label="Learning streak" value={`${stats.streak} day${stats.streak === 1 ? '' : 's'}`} hint="Keep it going!" tone="warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Career path completion" className="lg:col-span-1">
          {stats.perCareer.length ? (
            <ul className="grid gap-5">
              {stats.perCareer.map((c) => (
                <li key={c.id} className="flex items-center gap-4">
                  <ProgressRing value={c.percent} size={84} label={`${c.career.shortTitle} completion`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <CareerIcon id={c.id} size="sm" />
                      <p className="truncate font-medium text-foreground">{c.career.shortTitle}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {c.done} of {c.total} modules
                    </p>
                    <p className="text-xs text-muted-foreground">{c.id === data.primaryCareer ? 'Primary path' : 'Exploration path'}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Select a career path to start tracking.</p>
          )}
        </Panel>

        <Panel title="Progress over time" description="Cumulative roadmap completion by week" className="lg:col-span-2">
          <ProgressAreaChart data={series} xKey="week" yKey="progress" label="Weekly progress" />
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Assessment scores" description="Your most recent attempts" className="lg:col-span-2">
          {scoreData.length ? (
            <ScoreBarChart data={scoreData} xKey="name" bars={[{ key: 'score', name: 'Score', color: 'var(--chart-1)' }]} label="Recent scores" />
          ) : (
            <p className="text-sm text-muted-foreground">Complete an assessment to see your scores here.</p>
          )}
        </Panel>
        <Panel title="Module breakdown">
          <DonutChart
            label="Completed versus remaining modules"
            data={[
              { name: 'Completed', value: stats.modulesDone, color: 'var(--chart-1)' },
              { name: 'Remaining', value: Math.max(stats.modulesTotal - stats.modulesDone, 0), color: 'var(--muted)' },
            ]}
          />
          <p className="mt-2 text-center text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{stats.modulesDone}</span> completed ·{' '}
            {Math.max(stats.modulesTotal - stats.modulesDone, 0)} remaining
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Learning activity" description="Last 4 weeks">
          <div className="grid grid-cols-7 gap-1.5" role="list" aria-label="Daily activity">
            {heatmap.map((d) => (
              <span
                key={d.key}
                role="listitem"
                title={`${d.label}: ${d.active ? 'active' : 'no activity'}`}
                aria-label={`${d.label}: ${d.active ? 'active' : 'no activity'}`}
                className={cn('aspect-square rounded-md', d.active ? 'bg-primary' : 'bg-muted')}
              />
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{heatmap.filter((d) => d.active).length} active days in the last 28 days</p>
        </Panel>

        <Panel title="Skills completed" className="lg:col-span-2">
          {stats.skillsCompleted.length ? (
            <ul className="flex flex-wrap gap-2">
              {stats.skillsCompleted.map((s) => (
                <li key={s} className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 text-sm font-medium text-success">
                  <BookCheck className="size-3.5" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Mark roadmap modules as completed to earn skills.</p>
          )}
        </Panel>
      </div>

      <Panel
        title="Milestones & achievements"
        description={`${achieved} of ${milestones.length} unlocked`}
        action={<ProgressBar value={(achieved / milestones.length) * 100} className="w-32" label="Milestones unlocked" tone="success" />}
      >
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li
              key={m.title}
              className={cn('flex items-center gap-3 rounded-lg border p-3', m.achieved ? 'bg-card' : 'bg-muted/40 opacity-70')}
            >
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-lg',
                  m.achieved ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
                )}
                aria-hidden="true"
              >
                {m.achieved ? <m.icon className="size-5" /> : <Lock className="size-4" />}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {m.title}
                  <span className="sr-only">{m.achieved ? ' (unlocked)' : ' (locked)'}</span>
                </p>
                <p className="text-xs text-muted-foreground">{m.description}</p>
              </div>
              {m.achieved && <Award className="ml-auto size-4 shrink-0 text-primary" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
