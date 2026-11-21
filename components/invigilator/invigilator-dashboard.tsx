'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ClipboardCheck, TrendingUp, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DonutChart, ProgressAreaChart, ScoreBarChart } from '@/components/charts/charts'
import { PageHeader, Panel, UserAvatar } from '@/components/common/page'
import { StatCard } from '@/components/common/stat-card'
import { careerMap } from '@/lib/data/careers'
import { classGroups, classStudents, getStudentAvgScore, getStudentProgress, isFallingBehind } from '@/lib/data/classes'
import { useAppStore } from '@/lib/store'
import type { CareerId } from '@/lib/types'
import { ClassFilter } from './class-filter'
import { StudentTable } from './student-table'

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0)
const CAREER_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--muted-foreground)']

export function InvigilatorDashboard() {
  const { user } = useAppStore()
  const [classId, setClassId] = useState('all')
  const students = classId === 'all' ? classStudents : classStudents.filter((s) => s.classId === classId)
  const behind = students.filter(isFallingBehind)
  const classAvg = avg(students.map(getStudentProgress))
  const scoreAvg = avg(students.filter((s) => s.assessmentScores.length).map(getStudentAvgScore))
  const attempts = students.reduce((n, s) => n + s.assessmentScores.length, 0)

  const classComparison = classGroups.map((c) => {
    const members = classStudents.filter((s) => s.classId === c.id)
    return {
      name: c.name.replace('CSE – ', ''),
      progress: avg(members.map(getStudentProgress)),
      score: avg(members.filter((s) => s.assessmentScores.length).map(getStudentAvgScore)),
    }
  })

  const weeks = Math.max(...students.map((s) => s.weeklyProgress.length), 0)
  const trend = Array.from({ length: weeks }, (_, i) => ({
    week: `W${i + 1}`,
    progress: avg(students.map((s) => s.weeklyProgress[i] ?? 0)),
  }))

  const careerCounts = new Map<CareerId, number>()
  students.forEach((s) => careerCounts.set(s.primaryCareer, (careerCounts.get(s.primaryCareer) ?? 0) + 1))
  const careerDist = [...careerCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id, value], i) => ({ name: careerMap[id].shortTitle, value, color: CAREER_COLORS[i % CAREER_COLORS.length] }))

  const top = [...students].sort((a, b) => getStudentProgress(b) - getStudentProgress(a)).slice(0, 5)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Welcome, ${user?.name.split(' ').slice(0, 2).join(' ') ?? 'Invigilator'}`}
        description="Monitor progress and assessment performance across your assigned classes."
        actions={<ClassFilter value={classId} onChange={setClassId} />}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total students" value={students.length} hint={classId === 'all' ? `${classGroups.length} classes` : classGroups.find((c) => c.id === classId)?.semester} />
        <StatCard icon={TrendingUp} label="Class avg. progress" value={`${classAvg}%`} hint="Roadmap completion" tone="accent" />
        <StatCard icon={ClipboardCheck} label="Avg. assessment score" value={`${scoreAvg}%`} hint={`${attempts} attempts`} tone="success" />
        <StatCard icon={AlertTriangle} label="Falling behind" value={behind.length} hint="Low progress or scores" tone="destructive" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Class progress trend" description="Average roadmap completion per week" className="lg:col-span-2">
          <ProgressAreaChart data={trend} xKey="week" yKey="progress" label="Class progress trend" />
        </Panel>
        <Panel title="Primary career choices">
          <DonutChart data={careerDist} label="Distribution of primary career paths" />
          <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
            {careerDist.map((c) => (
              <li key={c.name} className="flex items-center gap-1.5 text-muted-foreground">
                <span className="size-2.5 shrink-0 rounded-sm" style={{ background: c.color }} aria-hidden="true" />
                <span className="truncate">{c.name}</span>
                <span className="ml-auto font-medium text-foreground">{c.value}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Class-wise comparison" description="Progress vs. assessment performance" className="lg:col-span-2">
          <ScoreBarChart
            data={classComparison}
            xKey="name"
            bars={[
              { key: 'progress', name: 'Avg. progress', color: 'var(--chart-1)' },
              { key: 'score', name: 'Avg. score', color: 'var(--chart-2)' },
            ]}
            label="Class comparison"
          />
        </Panel>
        <Panel title="Students falling behind" description={`Below 25% progress or 50% avg. score`}>
          {behind.length ? (
            <ul className="grid gap-3">
              {behind.map((s) => (
                <li key={s.id}>
                  <Link href={`/invigilator/students/${s.id}`} className="flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50">
                    <UserAvatar name={s.name} className="size-8" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {getStudentProgress(s)}% progress · {s.assessmentScores.length ? `${getStudentAvgScore(s)}% avg` : 'No attempts'}
                      </p>
                    </div>
                    <AlertTriangle className="size-4 shrink-0 text-destructive" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Everyone is on track.</p>
          )}
        </Panel>
      </div>

      <Panel
        title="Top performers"
        action={
          <Button asChild variant="outline" size="sm">
            <Link href="/invigilator/students">View all students</Link>
          </Button>
        }
      >
        <StudentTable students={top} compact={classId !== 'all'} />
      </Panel>
    </div>
  )
}
