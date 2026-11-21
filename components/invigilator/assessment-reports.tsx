'use client'

import { useState } from 'react'
import { ScoreBarChart } from '@/components/charts/charts'
import { PageHeader, Panel } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { assessments } from '@/lib/data/assessments'
import { classStudents } from '@/lib/data/classes'
import { cn } from '@/lib/utils'
import { ClassFilter } from './class-filter'

export function AssessmentReports() {
  const [classId, setClassId] = useState('all')
  const students = classId === 'all' ? classStudents : classStudents.filter((s) => s.classId === classId)

  const rows = assessments.map((a) => {
    const scores = students.flatMap((s) => s.assessmentScores.filter((r) => r.title === a.title).map((r) => r.score))
    const average = scores.length ? Math.round(scores.reduce((x, y) => x + y, 0) / scores.length) : 0
    return {
      id: a.id,
      title: a.title,
      attempts: scores.length,
      average,
      highest: scores.length ? Math.max(...scores) : 0,
      lowest: scores.length ? Math.min(...scores) : 0,
      passRate: scores.length ? Math.round((scores.filter((x) => x >= 50).length / scores.length) * 100) : 0,
    }
  })

  const buckets = [
    { name: '0–39%', min: 0, max: 39 },
    { name: '40–59%', min: 40, max: 59 },
    { name: '60–79%', min: 60, max: 79 },
    { name: '80–100%', min: 80, max: 100 },
  ]
  const allScores = students.flatMap((s) => s.assessmentScores.map((r) => r.score))
  const distribution = buckets.map((b) => ({
    name: b.name,
    share: allScores.length ? Math.round((allScores.filter((x) => x >= b.min && x <= b.max).length / allScores.length) * 100) : 0,
  }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Assessment reports" description="Performance across every career assessment in your classes." actions={<ClassFilter value={classId} onChange={setClassId} />} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Average score by assessment">
          <ScoreBarChart
            data={rows.map((r) => ({ name: r.title.split(' ')[0], average: r.average, pass: r.passRate }))}
            xKey="name"
            bars={[
              { key: 'average', name: 'Avg. score', color: 'var(--chart-1)' },
              { key: 'pass', name: 'Pass rate', color: 'var(--chart-2)' },
            ]}
            label="Average score by assessment"
          />
        </Panel>
        <Panel title="Score distribution" description="Share of all attempts">
          <ScoreBarChart data={distribution} xKey="name" bars={[{ key: 'share', name: 'Share of attempts', color: 'var(--chart-3)' }]} label="Score distribution" />
        </Panel>
      </div>

      <Panel title="Assessment summary">
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="px-5 py-2 font-medium">Assessment</th>
                <th scope="col" className="px-3 py-2 font-medium">Attempts</th>
                <th scope="col" className="px-3 py-2 font-medium">Average</th>
                <th scope="col" className="px-3 py-2 font-medium">High / Low</th>
                <th scope="col" className="px-5 py-2 font-medium">Pass rate</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="px-5 py-3 font-medium text-foreground">{r.title}</td>
                  <td className="px-3 py-3 text-muted-foreground">{r.attempts}</td>
                  <td className={cn('px-3 py-3 font-medium', r.average >= 70 ? 'text-success' : r.average >= 50 ? 'text-foreground' : 'text-destructive')}>
                    {r.attempts ? `${r.average}%` : '—'}
                  </td>
                  <td className="px-3 py-3 text-muted-foreground">{r.attempts ? `${r.highest}% / ${r.lowest}%` : '—'}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={r.passRate} size="sm" className="w-24" label={`${r.title} pass rate`} tone="success" />
                      <span className="text-muted-foreground">{r.attempts ? `${r.passRate}%` : '—'}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  )
}
