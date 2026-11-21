import type { Metadata } from 'next'
import { AiPractice } from '@/components/student/ai-practice'

export const metadata: Metadata = { title: 'AI Practice · CareerPath' }

export default function AiPracticePage() {
  return <AiPractice />
}
