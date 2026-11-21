import type { Metadata } from 'next'
import { ProgressDashboard } from '@/components/student/progress-dashboard'

export const metadata: Metadata = { title: 'Progress · CareerPath' }

export default function ProgressPage() {
  return <ProgressDashboard />
}
