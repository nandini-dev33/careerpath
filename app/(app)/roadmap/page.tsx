import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Roadmap } from '@/components/student/roadmap'

export const metadata: Metadata = { title: 'Learning Roadmap · CareerPath' }

export default function RoadmapPage() {
  return (
    <Suspense>
      <Roadmap />
    </Suspense>
  )
}
