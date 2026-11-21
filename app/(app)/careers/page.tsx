import type { Metadata } from 'next'
import { CareerExplorer } from '@/components/student/career-explorer'

export const metadata: Metadata = { title: 'Explore Careers · CareerPath' }

export default function CareersPage() {
  return <CareerExplorer />
}
