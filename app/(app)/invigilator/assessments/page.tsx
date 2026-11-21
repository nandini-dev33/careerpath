import type { Metadata } from 'next'
import { AssessmentReports } from '@/components/invigilator/assessment-reports'

export const metadata: Metadata = { title: 'Assessment Reports · CareerPath' }

export default function AssessmentReportsPage() {
  return <AssessmentReports />
}
