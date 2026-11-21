'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { PageHeader, Panel } from '@/components/common/page'
import { careerMap } from '@/lib/data/careers'
import { classStudents, getStudentAvgScore, getStudentProgress, isFallingBehind } from '@/lib/data/classes'
import { cn } from '@/lib/utils'
import { ClassFilter } from './class-filter'
import { StudentTable } from './student-table'

type Sort = 'name' | 'progress' | 'score'
type Status = 'all' | 'risk' | 'track'

export function StudentDirectory() {
  const [classId, setClassId] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('progress')
  const [status, setStatus] = useState<Status>('all')

  const q = query.trim().toLowerCase()
  const students = classStudents
    .filter((s) => classId === 'all' || s.classId === classId)
    .filter((s) => (status === 'all' ? true : status === 'risk' ? isFallingBehind(s) : !isFallingBehind(s)))
    .filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        careerMap[s.primaryCareer].title.toLowerCase().includes(q),
    )
    .sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name) : sort === 'progress' ? getStudentProgress(b) - getStudentProgress(a) : getStudentAvgScore(b) - getStudentAvgScore(a),
    )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Students" description="Search, filter and open any student to see their detailed progress." actions={<ClassFilter value={classId} onChange={setClassId} />} />
      <Panel>
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="student-search" className="sr-only">
              Search students
            </label>
            <input
              id="student-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, roll number or career"
              className="h-10 w-full rounded-lg border bg-card pl-9 pr-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <div role="radiogroup" aria-label="Status" className="inline-flex gap-1 rounded-lg bg-muted p-1">
              {(['all', 'track', 'risk'] as Status[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={status === v}
                  onClick={() => setStatus(v)}
                  className={cn('rounded-md px-3 py-1.5 text-sm font-medium', status === v ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground')}
                >
                  {v === 'all' ? 'All' : v === 'risk' ? 'At risk' : 'On track'}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-9 rounded-lg border bg-card px-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                <option value="progress">Progress</option>
                <option value="score">Avg. score</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        </div>
        <p className="mb-2 text-xs text-muted-foreground" aria-live="polite">
          Showing {students.length} student{students.length === 1 ? '' : 's'}
        </p>
        <StudentTable students={students} compact={classId !== 'all'} />
      </Panel>
    </div>
  )
}
