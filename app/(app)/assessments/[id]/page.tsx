import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TakeAssessment } from '@/components/student/take-assessment'
import { assessments, getAssessment } from '@/lib/data/assessments'

export function generateStaticParams() {
  return assessments.map((a) => ({ id: a.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: `${getAssessment(id)?.title ?? 'Assessment'} · CareerPath` }
}

export default async function AssessmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!getAssessment(id)) notFound()
  return <TakeAssessment id={id} />
}
