import type { Difficulty, Question } from '@/lib/types'

export interface GenerateResponse {
  topic: string
  difficulty: Difficulty
  questions: Question[]
  model: string
}

export interface FeedbackResponse {
  summary: string
  strengths: string[]
  improvements: string[]
  nextStep: string
  percent: number
}

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? 'Request failed')
  return res.json()
}

export function requestPracticeQuestions(topic: string, difficulty: Difficulty, count = 5) {
  return post<GenerateResponse>('/api/ai/generate', { topic, difficulty, count })
}

export function requestPracticeFeedback(input: {
  topic: string
  difficulty: Difficulty
  score: number
  total: number
  missedQuestions: string[]
}) {
  return post<FeedbackResponse>('/api/ai/feedback', input)
}
