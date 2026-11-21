'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressBar } from '@/components/common/progress-bar'
import type { Question } from '@/lib/types'
import { cn } from '@/lib/utils'

const LETTERS = ['A', 'B', 'C', 'D']

export function QuizRunner({
  questions,
  title,
  onSubmit,
}: {
  questions: Question[]
  title: string
  onSubmit: (answers: (number | null)[]) => void
}) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [confirming, setConfirming] = useState(false)
  const q = questions[index]
  const answered = answers.filter((a) => a !== null).length
  const unanswered = questions.length - answered

  function choose(option: number) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? option : a)))
    setConfirming(false)
  }

  function submit() {
    if (unanswered > 0 && !confirming) {
      setConfirming(true)
      return
    }
    onSubmit(answers)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <section className="rounded-xl border bg-card shadow-xs" aria-labelledby="question-heading">
        <div className="border-b p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">{title}</span>
            <span className="text-muted-foreground">
              {answered}/{questions.length} answered
            </span>
          </div>
          <ProgressBar value={(answered / questions.length) * 100} className="mt-3" label="Questions answered" />
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Question {index + 1} of {questions.length} · {q.topic}
          </p>
          <h2 id="question-heading" className="mt-2 text-lg font-semibold leading-snug text-foreground text-pretty">
            {q.question}
          </h2>
          <div role="radiogroup" aria-labelledby="question-heading" className="mt-5 grid gap-3">
            {q.options.map((opt, i) => {
              const selected = answers[index] === i
              return (
                <button
                  key={i}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => choose(i)}
                  className={cn(
                    'flex items-start gap-3 rounded-lg border p-4 text-left text-sm transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    selected ? 'border-primary bg-secondary' : 'hover:border-primary/40 hover:bg-muted/50',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold',
                      selected ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground',
                    )}
                    aria-hidden="true"
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="pt-0.5 text-foreground">{opt}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t p-5">
          <Button variant="outline" onClick={() => setIndex((i) => i - 1)} disabled={index === 0}>
            <ChevronLeft aria-hidden="true" />
            Previous
          </Button>
          {index < questions.length - 1 ? (
            <Button onClick={() => setIndex((i) => i + 1)}>
              Next
              <ChevronRight aria-hidden="true" />
            </Button>
          ) : (
            <Button onClick={submit}>
              <Send aria-hidden="true" />
              {confirming ? 'Submit anyway' : 'Submit'}
            </Button>
          )}
        </div>
      </section>

      <aside className="flex flex-col gap-4">
        <div className="rounded-xl border bg-card p-5 shadow-xs">
          <h3 className="text-sm font-semibold text-foreground">Question navigator</h3>
          <div className="mt-4 grid grid-cols-5 gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to question ${i + 1}${answers[i] !== null ? ' (answered)' : ''}`}
                aria-current={i === index ? 'step' : undefined}
                className={cn(
                  'flex aspect-square items-center justify-center rounded-md border text-sm font-medium transition-colors',
                  i === index && 'ring-2 ring-ring ring-offset-1',
                  answers[i] !== null ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:bg-muted',
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm bg-primary" aria-hidden="true" /> Answered
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded-sm border" aria-hidden="true" /> Pending
            </span>
          </div>
        </div>
        {confirming && (
          <p role="alert" className="rounded-lg border border-warning/40 bg-warning/10 p-3 text-sm text-foreground">
            You have {unanswered} unanswered question{unanswered > 1 ? 's' : ''}. Unanswered questions count as incorrect.
          </p>
        )}
        <Button className="w-full" variant="secondary" onClick={submit}>
          <Send aria-hidden="true" />
          {confirming ? 'Confirm submission' : 'Submit assessment'}
        </Button>
      </aside>
    </div>
  )
}
