import type { Metadata } from 'next'
import { MyPaths } from '@/components/student/my-paths'

export const metadata: Metadata = { title: 'My Career Paths · CareerPath' }

export default function MyPathsPage() {
  return <MyPaths />
}
