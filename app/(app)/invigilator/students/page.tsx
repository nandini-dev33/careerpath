import type { Metadata } from 'next'
import { StudentDirectory } from '@/components/invigilator/student-directory'

export const metadata: Metadata = { title: 'Students · CareerPath' }

export default function StudentsPage() {
  return <StudentDirectory />
}
