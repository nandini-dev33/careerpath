'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Clock, HelpCircle, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CareerIcon } from '@/components/common/career-icon'
import { PageHeader } from '@/components/common/page'
import { QuizResults, scoreAnswers } from '@/components/quiz/quiz-results'
import { QuizRunner } from '@/components/quiz/quiz-runner'
import { getAssessment } from '@/lib/data/assessments'
import { careerMap } from '@/lib/data/careers'
import { useAppStore } from '@/lib/store'

type Phase = { kind: 'intro' } | { kind: 'running'; attempt: number } | { kind: 'done'; answers: (number | null)[] }

export function TakeAssessment({ id }: { id: string }) {
  const assessment = getAssessment(id)!
  const { recordResult } = useAppStore()
  const [phase, setPhase] = useState<Phase>({ kind: 'intro' })
  const [attempt, setAttempt] = useState(0)

  function start() {
    setAttempt((a) => a + 1)
    setPhase({ kind: 'running', attempt: attempt + 1 })
    window.scrollTo({ top: 0 })
  }

  function finish(answers: (number | null)[]) {
    recordResult({
      assessmentId: assessment.id,
      careerId: assessment.careerId,
      title: assessment.title,
      score: scoreAnswers(assessment.questions, answers),
      total: assessment.questions.length,
      source: 'assessment',
    })
    setPhase({ kind: 'done', answers })
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/assessments">
            <ArrowLeft aria-hidden="true" />
            All assessments
          </Link>
        </Button>
      </div>
      <PageHeader title={assessment.title} description={careerMap[assessment.careerId].title} />

      {phase.kind === 'intro' && (
        <section className="mx-auto w-full max-w-2xl rounded-xl border bg-card p-6 text-center shadow-xs sm:p-8">
          <div className="flex justify-center">
            <CareerIcon id={assessment.careerId} size="lg" />
          </div>
          <p className="mt-4 text-muted-foreground text-pretty">{assessment.description}</p>
          <div className="mt-5 flex justify-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <HelpCircle className="size-4" aria-hidden="true" />
              {assessment.questions.length} questions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" />
              ~{assessment.durationMinutes} minutes
            </span>
          </div>
          <ul className="mx-auto mt-6 max-w-sm list-disc space-y-1 pl-5 text-left text-sm text-muted-foreground">
            <li>Each question has four options with one correct answer.</li>
            <li>Navigate freely between questions before submitting.</li>
            <li>Detailed explanations are shown after submission.</li>
          </ul>
          <Button size="lg" className="mt-6" onClick={start}>
            <PlayCircle aria-hidden="true" />
            Start assessment
          </Button>
        </section>
      )}

      {phase.kind === 'running' && (
        <QuizRunner key={phase.attempt} questions={assessment.questions} title={assessment.title} onSubmit={finish} />
      )}

      {phase.kind === 'done' && (
        <QuizResults
          questions={assessment.questions}
          answers={phase.answers}
          onRetake={start}
          extraActions={
            <Button asChild variant="outline">
              <Link href={`/roadmap?career=${assessment.careerId}`}>Review roadmap</Link>
            </Button>
          }
        />
      )}
    </div>
  )
}
