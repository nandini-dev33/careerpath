import { NextResponse } from 'next/server'
import { generateMockQuestions, isAiTopic } from '@/lib/ai/mock-engine'
import type { Difficulty } from '@/lib/types'

const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard']

// To connect a real model, replace generateMockQuestions with an AI SDK `generateText`
// call using structured output. Keep it here on the server so no keys reach the browser.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const topic = typeof body?.topic === 'string' ? body.topic : ''
  const difficulty = body?.difficulty as Difficulty
  const count = Math.min(Math.max(Number(body?.count) || 5, 3), 6)

  if (!isAiTopic(topic) || !DIFFICULTIES.includes(difficulty)) {
    return NextResponse.json({ error: 'Invalid topic or difficulty' }, { status: 400 })
  }

  await new Promise((r) => setTimeout(r, 900))

  return NextResponse.json({
    topic,
    difficulty,
    questions: generateMockQuestions(topic, difficulty, count),
    model: 'mock-careerpath-v1',
  })
}
