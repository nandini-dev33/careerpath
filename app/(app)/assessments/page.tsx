import type { Metadata } from 'next'
import { AssessmentList } from '@/components/student/assessment-list'

export const metadata: Metadata = { title: 'Assessments · CareerPath' }

export default function AssessmentsPage() {
  return <AssessmentList />
}
