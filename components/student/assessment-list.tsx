'use client'

import Link from 'next/link'
import { Clock, HelpCircle, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { PageHeader, Panel } from '@/components/common/page'
import { assessments } from '@/lib/data/assessments'
import { careerMap } from '@/lib/data/careers'
import { formatRelative } from '@/lib/stats'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export function AssessmentList() {
  const { data } = useAppStore()
  const selected = [data.primaryCareer, data.explorationCareer]
  const sorted = [...assessments].sort((a, b) => Number(selected.includes(b.careerId)) - Number(selected.includes(a.careerId)))
  const history = data.results.slice(0, 8)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Assessments" description="Test your knowledge with timed multiple-choice assessments for each career path." />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {sorted.map((a) => {
          const attempts = data.results.filter((r) => r.assessmentId === a.id)
          const best = attempts.length ? Math.max(...attempts.map((r) => Math.round((r.score / r.total) * 100))) : null
          const recommended = selected.includes(a.careerId)
          return (
            <article key={a.id} className={cn('flex flex-col rounded-xl border bg-card p-5 shadow-xs', recommended && 'border-primary/50')}>
              <div className="flex items-start justify-between gap-2">
                <CareerIcon id={a.careerId} />
                {recommended && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-primary">
                    <Star className="size-3" aria-hidden="true" />
                    Your path
                  </span>
                )}
              </div>
              <h2 className="mt-4 font-semibold text-foreground">{a.title}</h2>
              <p className="text-xs text-muted-foreground">{careerMap[a.careerId].title}</p>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{a.description}</p>
              <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <HelpCircle className="size-3.5" aria-hidden="true" />
                  {a.questions.length} questions
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {a.durationMinutes} min
                </span>
              </div>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="text-sm">
                  {best !== null ? (
                    <>
                      <span className="text-muted-foreground">Best: </span>
                      <span className="font-semibold text-foreground">{best}%</span>
                    </>
                  ) : (
                    <span className="text-muted-foreground">Not attempted</span>
                  )}
                </span>
                <Button asChild size="sm" variant={best !== null ? 'outline' : 'default'}>
                  <Link href={`/assessments/${a.id}`}>{best !== null ? 'Retake' : 'Start'}</Link>
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      <Panel title="Attempt history" description="Assessments and AI practice sessions">
        {history.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th scope="col" className="py-2 pr-4 font-medium">Title</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Type</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Score</th>
                  <th scope="col" className="py-2 font-medium">When</th>
                </tr>
              </thead>
              <tbody>
                {history.map((r) => {
                  const pct = Math.round((r.score / r.total) * 100)
                  return (
                    <tr key={r.id} className="border-b last:border-0">
                      <td className="py-3 pr-4 font-medium text-foreground">{r.title}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{r.source === 'assessment' ? 'Assessment' : 'AI Practice'}</td>
                      <td className="py-3 pr-4">
                        <span className={cn('font-semibold', pct >= 70 ? 'text-success' : pct >= 50 ? 'text-foreground' : 'text-destructive')}>
                          {r.score}/{r.total}
                        </span>
                        <span className="ml-1 text-muted-foreground">({pct}%)</span>
                      </td>
                      <td className="py-3 text-muted-foreground">{formatRelative(r.date)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No attempts yet.</p>
        )}
      </Panel>
    </div>
  )
}
