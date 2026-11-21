import type { Metadata } from 'next'
import { InvigilatorDashboard } from '@/components/invigilator/invigilator-dashboard'

export const metadata: Metadata = { title: 'Invigilator Dashboard · CareerPath' }

export default function InvigilatorPage() {
  return <InvigilatorDashboard />
}
