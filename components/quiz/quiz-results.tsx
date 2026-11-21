'use client'

import { CheckCircle2, CircleSlash, Lightbulb, RotateCcw, Trophy, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/charts/charts'
import type { Question } from '@/lib/types'
import { cn } from '@/lib/utils'

const LETTERS = ['A', 'B', 'C', 'D']

export function scoreAnswers(questions: Question[], answers: (number | null)[]) {
  return questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0)
}

function verdict(pct: number) {
  if (pct >= 80) return { title: 'Excellent work!', text: 'You have a strong grasp of this material.' }
  if (pct >= 60) return { title: 'Good job!', text: 'Solid understanding — review the missed questions to level up.' }
  if (pct >= 40) return { title: 'Keep practicing', text: 'Revisit the related roadmap modules and try again.' }
  return { title: 'Needs improvement', text: 'Go back to the fundamentals and retake when ready.' }
}

export function QuizResults({
  questions,
  answers,
  onRetake,
  extraActions,
  children,
}: {
  questions: Question[]
  answers: (number | null)[]
  onRetake: () => void
  extraActions?: React.ReactNode
  children?: React.ReactNode
}) {
  const score = scoreAnswers(questions, answers)
  const pct = Math.round((score / questions.length) * 100)
  const skipped = answers.filter((a) => a === null).length
  const v = verdict(pct)

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col items-center gap-6 rounded-xl border bg-card p-6 shadow-xs sm:flex-row" aria-label="Score summary">
        <ProgressRing value={pct} size={132} label="Score" />
        <div className="flex-1 text-center sm:text-left">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
            <Trophy className="size-4" aria-hidden="true" />
            Results
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-foreground">{v.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
          <dl className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:justify-start">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
              <dt className="text-muted-foreground">Correct</dt>
              <dd className="font-semibold text-foreground">{score}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <XCircle className="size-4 text-destructive" aria-hidden="true" />
              <dt className="text-muted-foreground">Incorrect</dt>
              <dd className="font-semibold text-foreground">{questions.length - score - skipped}</dd>
            </div>
            <div className="flex items-center gap-1.5">
              <CircleSlash className="size-4 text-muted-foreground" aria-hidden="true" />
              <dt className="text-muted-foreground">Skipped</dt>
              <dd className="font-semibold text-foreground">{skipped}</dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <Button onClick={onRetake}>
            <RotateCcw aria-hidden="true" />
            Retake
          </Button>
          {extraActions}
        </div>
      </section>

      {children}

      <section aria-labelledby="review-heading" className="flex flex-col gap-4">
        <h2 id="review-heading" className="text-lg font-semibold text-foreground">
          Answer review
        </h2>
        {questions.map((q, i) => {
          const chosen = answers[i]
          const correct = chosen === q.answer
          return (
            <article key={q.id} className="rounded-xl border bg-card p-5 shadow-xs">
              <div className="flex items-start gap-3">
                {correct ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-label="Correct" />
                ) : (
                  <XCircle className="mt-0.5 size-5 shrink-0 text-destructive" aria-label={chosen === null ? 'Skipped' : 'Incorrect'} />
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted-foreground">
                    Question {i + 1} · {q.topic}
                  </p>
                  <h3 className="mt-0.5 font-medium text-foreground text-pretty">{q.question}</h3>
                  <ul className="mt-3 grid gap-2">
                    {q.options.map((opt, oi) => {
                      const isAnswer = oi === q.answer
                      const isChosen = oi === chosen
                      return (
                        <li
                          key={oi}
                          className={cn(
                            'flex items-start gap-2 rounded-md border px-3 py-2 text-sm',
                            isAnswer && 'border-success/40 bg-success/10',
                            isChosen && !isAnswer && 'border-destructive/40 bg-destructive/10',
                          )}
                        >
                          <span className="font-semibold text-muted-foreground">{LETTERS[oi]}.</span>
                          <span className="flex-1 text-foreground">{opt}</span>
                          {isAnswer && <span className="text-xs font-medium text-success">Correct answer</span>}
                          {isChosen && !isAnswer && <span className="text-xs font-medium text-destructive">Your answer</span>}
                        </li>
                      )
                    })}
                  </ul>
                  <p className="mt-3 flex gap-2 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground">
                    <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="font-medium text-foreground">Explanation: </span>
                      {q.explanation}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
