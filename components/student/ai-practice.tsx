'use client'

import { useState } from 'react'
import { ArrowLeft, Bot, CheckCircle2, Loader2, Sparkles, Target, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/common/page'
import { QuizResults, scoreAnswers } from '@/components/quiz/quiz-results'
import { QuizRunner } from '@/components/quiz/quiz-runner'
import { type FeedbackResponse, type GenerateResponse, requestPracticeFeedback, requestPracticeQuestions } from '@/lib/ai/client'
import { AI_TOPICS } from '@/lib/ai/question-bank'
import { useAppStore } from '@/lib/store'
import type { Difficulty } from '@/lib/types'
import { cn } from '@/lib/utils'

const DIFFICULTIES: { value: Difficulty; hint: string }[] = [
  { value: 'Easy', hint: 'Core concepts & definitions' },
  { value: 'Medium', hint: 'Applied understanding' },
  { value: 'Hard', hint: 'Deep, scenario-based' },
]
const COUNTS = [3, 5, 8]

type Phase =
  | { kind: 'setup' }
  | { kind: 'running'; set: GenerateResponse; attempt: number }
  | { kind: 'done'; set: GenerateResponse; answers: (number | null)[] }

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={cn(
        'rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted',
      )}
    >
      {children}
    </button>
  )
}

function FeedbackPanel({ feedback, loading, error }: { feedback: FeedbackResponse | null; loading: boolean; error: string | null }) {
  return (
    <section className="rounded-xl border border-primary/30 bg-secondary/40 p-5" aria-live="polite" aria-labelledby="ai-feedback">
      <h2 id="ai-feedback" className="flex items-center gap-2 font-semibold text-foreground">
        <Bot className="size-5 text-primary" aria-hidden="true" />
        AI feedback
      </h2>
      {loading && (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Analyzing your answers…
        </p>
      )}
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      {feedback && (
        <div className="mt-3 grid gap-4">
          <p className="text-sm text-foreground text-pretty">{feedback.summary}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-success">
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                Strengths
              </h3>
              <ul className="mt-2 grid gap-1 text-sm text-foreground">
                {feedback.strengths.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-warning-foreground">
                <TrendingUp className="size-3.5" aria-hidden="true" />
                Areas to improve
              </h3>
              <ul className="mt-2 grid gap-1 text-sm text-foreground">
                {feedback.improvements.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="flex items-start gap-2 rounded-lg bg-card p-3 text-sm text-foreground">
            <Target className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <span className="font-medium">Suggested next step: </span>
              {feedback.nextStep}
            </span>
          </p>
        </div>
      )}
    </section>
  )
}

export function AiPractice() {
  const { recordResult } = useAppStore()
  const [topic, setTopic] = useState<string>(AI_TOPICS[0])
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium')
  const [count, setCount] = useState(5)
  const [phase, setPhase] = useState<Phase>({ kind: 'setup' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<FeedbackResponse | null>(null)
  const [feedbackLoading, setFeedbackLoading] = useState(false)
  const [feedbackError, setFeedbackError] = useState<string | null>(null)

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const set = await requestPracticeQuestions(topic, difficulty, count)
      setPhase({ kind: 'running', set, attempt: Date.now() })
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not generate questions.')
    } finally {
      setLoading(false)
    }
  }

  async function finish(set: GenerateResponse, answers: (number | null)[]) {
    const score = scoreAnswers(set.questions, answers)
    recordResult({
      assessmentId: `ai-${set.topic}-${set.difficulty}`,
      careerId: null,
      title: `AI Practice: ${set.topic} (${set.difficulty})`,
      score,
      total: set.questions.length,
      source: 'ai-practice',
    })
    setPhase({ kind: 'done', set, answers })
    setFeedback(null)
    setFeedbackError(null)
    setFeedbackLoading(true)
    window.scrollTo({ top: 0 })
    try {
      const fb = await requestPracticeFeedback({
        topic: set.topic,
        difficulty: set.difficulty,
        score,
        total: set.questions.length,
        missedQuestions: set.questions.filter((q, i) => answers[i] !== q.answer).map((q) => q.question),
      })
      setFeedback(fb)
    } catch (e) {
      setFeedbackError(e instanceof Error ? e.message : 'Feedback unavailable.')
    } finally {
      setFeedbackLoading(false)
    }
  }

  if (phase.kind === 'running') {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title={`AI Practice · ${phase.set.topic}`}
          description={`${phase.set.difficulty} difficulty · ${phase.set.questions.length} generated questions`}
          actions={
            <Button variant="outline" onClick={() => setPhase({ kind: 'setup' })}>
              <ArrowLeft aria-hidden="true" />
              Change topic
            </Button>
          }
        />
        <QuizRunner key={phase.attempt} questions={phase.set.questions} title="Practice set" onSubmit={(a) => finish(phase.set, a)} />
      </div>
    )
  }

  if (phase.kind === 'done') {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title={`AI Practice · ${phase.set.topic}`} description={`${phase.set.difficulty} difficulty`} />
        <QuizResults
          questions={phase.set.questions}
          answers={phase.answers}
          onRetake={() => setPhase({ kind: 'running', set: phase.set, attempt: Date.now() })}
          extraActions={
            <>
              <Button variant="outline" onClick={generate} disabled={loading}>
                {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
                New questions
              </Button>
              <Button variant="ghost" onClick={() => setPhase({ kind: 'setup' })}>
                Change topic
              </Button>
            </>
          }
        >
          <FeedbackPanel feedback={feedback} loading={feedbackLoading} error={feedbackError} />
        </QuizResults>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="AI Practice" description="Generate personalized practice questions for any skill and get AI feedback on your answers." />

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border bg-card p-6 shadow-xs lg:col-span-2" aria-labelledby="generator-heading">
          <h2 id="generator-heading" className="flex items-center gap-2 font-semibold text-foreground">
            <Sparkles className="size-5 text-primary" aria-hidden="true" />
            Question generator
          </h2>

          <div className="mt-6 grid gap-6">
            <fieldset>
              <legend className="text-sm font-medium text-foreground">Skill or topic</legend>
              <div role="radiogroup" className="mt-2 flex flex-wrap gap-2">
                {AI_TOPICS.map((t) => (
                  <Chip key={t} active={topic === t} onClick={() => setTopic(t)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-foreground">Difficulty level</legend>
              <div role="radiogroup" className="mt-2 grid gap-2 sm:grid-cols-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    role="radio"
                    aria-checked={difficulty === d.value}
                    onClick={() => setDifficulty(d.value)}
                    className={cn(
                      'rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      difficulty === d.value ? 'border-primary bg-secondary' : 'hover:bg-muted',
                    )}
                  >
                    <span className="block text-sm font-medium text-foreground">{d.value}</span>
                    <span className="block text-xs text-muted-foreground">{d.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-medium text-foreground">Number of questions</legend>
              <div role="radiogroup" className="mt-2 flex gap-2">
                {COUNTS.map((c) => (
                  <Chip key={c} active={count === c} onClick={() => setCount(c)}>
                    {c}
                  </Chip>
                ))}
              </div>
            </fieldset>

            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}

            <div>
              <Button size="lg" onClick={generate} disabled={loading}>
                {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
                {loading ? 'Generating questions…' : 'Generate practice questions'}
              </Button>
            </div>
          </div>
        </section>

        <aside className="flex flex-col gap-4">
          <div className="rounded-xl border bg-card p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-foreground">How it works</h3>
            <ol className="mt-3 grid gap-3 text-sm text-muted-foreground">
              {['Choose a topic and difficulty', 'AI generates a fresh question set', 'Attempt the questions at your pace', 'Get explanations and personalized feedback'].map(
                (s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ),
              )}
            </ol>
          </div>
          <div className="rounded-xl border border-dashed bg-muted/40 p-5 text-sm text-muted-foreground">
            <p className="font-medium text-foreground">Prototype mode</p>
            <p className="mt-1 text-pretty">
              Questions come from a simulated AI engine via a server API route. A real model can be connected on the server later
              without changing this page.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
