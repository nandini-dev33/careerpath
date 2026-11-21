import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { StudentDetail } from '@/components/invigilator/student-detail'
import { classStudents, getStudent } from '@/lib/data/classes'

export function generateStaticParams() {
  return classStudents.map((s) => ({ id: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  return { title: `${getStudent(id)?.name ?? 'Student'} · CareerPath` }
}

export default async function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!getStudent(id)) notFound()
  return <StudentDetail id={id} />
}
