'use client'

import Link from 'next/link'
import { AlertTriangle, ChevronRight } from 'lucide-react'
import { CareerIcon } from '@/components/common/career-icon'
import { UserAvatar } from '@/components/common/page'
import { ProgressBar } from '@/components/common/progress-bar'
import { careerMap } from '@/lib/data/careers'
import { classGroups, getStudentAvgScore, getStudentProgress, isFallingBehind } from '@/lib/data/classes'
import type { ClassStudent } from '@/lib/types'
import { cn } from '@/lib/utils'

export function StudentTable({ students, compact = false }: { students: ClassStudent[]; compact?: boolean }) {
  if (!students.length) return <p className="py-6 text-center text-sm text-muted-foreground">No students match your filters.</p>
  return (
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th scope="col" className="px-5 py-2 font-medium">Student</th>
            {!compact && <th scope="col" className="px-3 py-2 font-medium">Class</th>}
            <th scope="col" className="px-3 py-2 font-medium">Career paths</th>
            <th scope="col" className="px-3 py-2 font-medium">Progress</th>
            <th scope="col" className="px-3 py-2 font-medium">Avg. score</th>
            <th scope="col" className="px-5 py-2 font-medium">
              <span className="sr-only">Open</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const progress = getStudentProgress(s)
            const score = getStudentAvgScore(s)
            const behind = isFallingBehind(s)
            return (
              <tr key={s.id} className="group relative border-b last:border-0 hover:bg-muted/40">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <UserAvatar name={s.name} className="size-9" />
                    <div className="min-w-0">
                      <Link href={`/invigilator/students/${s.id}`} className="font-medium text-foreground after:absolute after:inset-0 hover:underline">
                        {s.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">{s.rollNo}</p>
                    </div>
                    {behind && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                        <AlertTriangle className="size-3" aria-hidden="true" />
                        At risk
                      </span>
                    )}
                  </div>
                </td>
                {!compact && <td className="px-3 py-3 text-muted-foreground">{classGroups.find((c) => c.id === s.classId)?.name}</td>}
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    <CareerIcon id={s.primaryCareer} size="sm" />
                    <CareerIcon id={s.explorationCareer} size="sm" />
                    <span className="ml-1 hidden text-xs text-muted-foreground xl:inline">
                      {careerMap[s.primaryCareer].shortTitle} / {careerMap[s.explorationCareer].shortTitle}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <ProgressBar value={progress} size="sm" className="w-24" label={`${s.name} progress`} tone={behind ? 'destructive' : 'primary'} />
                    <span className="w-9 text-right font-medium text-foreground">{progress}%</span>
                  </div>
                </td>
                <td className={cn('px-3 py-3 font-medium', score >= 70 ? 'text-success' : score >= 50 ? 'text-foreground' : 'text-destructive')}>
                  {s.assessmentScores.length ? `${score}%` : '—'}
                </td>
                <td className="px-5 py-3 text-right">
                  <ChevronRight className="ml-auto size-4 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
