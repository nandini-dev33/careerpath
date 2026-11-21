import type { Difficulty, Question } from '@/lib/types'
import { AI_TOPICS, questionBank, type AiTopic } from './question-bank'

const difficultyRank: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 }

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function shuffleOptions(q: Question): Question {
  const order = shuffle([0, 1, 2, 3])
  return {
    ...q,
    options: order.map((i) => q.options[i]) as Question['options'],
    answer: order.indexOf(q.answer),
  }
}

export function isAiTopic(value: string): value is AiTopic {
  return (AI_TOPICS as readonly string[]).includes(value)
}

export function generateMockQuestions(topic: AiTopic, difficulty: Difficulty, count: number): Question[] {
  const target = difficultyRank[difficulty]
  const ranked = shuffle(questionBank[topic]).sort(
    (a, b) => Math.abs(difficultyRank[a.difficulty] - target) - Math.abs(difficultyRank[b.difficulty] - target),
  )
  return ranked.slice(0, count).map((q, i) =>
    shuffleOptions({
      id: `gen-${Date.now()}-${i}`,
      topic,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
    }),
  )
}

export function generateMockFeedback(input: {
  topic: string
  difficulty: Difficulty
  score: number
  total: number
  missedQuestions: string[]
}) {
  const pct = input.total ? Math.round((input.score / input.total) * 100) : 0
  const level =
    pct >= 80 ? 'strong' : pct >= 50 ? 'developing' : 'early'

  const summary =
    level === 'strong'
      ? `Excellent work! You scored ${pct}% on ${input.difficulty.toLowerCase()} ${input.topic} questions, showing a solid grasp of the concepts.`
      : level === 'developing'
        ? `Good effort. You scored ${pct}% on ${input.topic}. You understand the fundamentals but a few concepts need reinforcement.`
        : `You scored ${pct}% on ${input.topic}. That is a great starting point — focus on the core concepts before moving on.`

  const strengths =
    pct >= 50
      ? [`Comfortable with ${input.difficulty.toLowerCase()}-level ${input.topic} concepts`, 'Consistent reasoning on applied questions']
      : ['Willingness to attempt challenging questions', 'Good foundation to build on']

  const improvements = input.missedQuestions.length
    ? input.missedQuestions.slice(0, 3).map((q) => `Revisit: ${q}`)
    : ['No gaps detected in this set — try a harder difficulty']

  const nextStep =
    level === 'strong'
      ? input.difficulty === 'Hard'
        ? `Apply ${input.topic} in a mini project to deepen mastery.`
        : `Move up to ${input.difficulty === 'Easy' ? 'Medium' : 'Hard'} difficulty.`
      : `Review the related roadmap module, then retry ${input.difficulty} questions.`

  return { summary, strengths, improvements, nextStep, percent: pct }
}
