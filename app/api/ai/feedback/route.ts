import { NextResponse } from 'next/server'
import { generateMockFeedback } from '@/lib/ai/mock-engine'
import type { Difficulty } from '@/lib/types'

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body || typeof body.topic !== 'string') {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  await new Promise((r) => setTimeout(r, 600))

  return NextResponse.json(
    generateMockFeedback({
      topic: body.topic.slice(0, 60),
      difficulty: (['Easy', 'Medium', 'Hard'].includes(body.difficulty) ? body.difficulty : 'Medium') as Difficulty,
      score: Number(body.score) || 0,
      total: Number(body.total) || 0,
      missedQuestions: Array.isArray(body.missedQuestions)
        ? body.missedQuestions.filter((q: unknown) => typeof q === 'string').slice(0, 6)
        : [],
    }),
  )
}
