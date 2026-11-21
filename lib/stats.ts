import { careerMap, getCareerProgress } from '@/lib/data/careers'
import { dayKey, type StudentData } from '@/lib/store'
import type { CareerId } from '@/lib/types'

export function getSelectedCareers(data: StudentData): CareerId[] {
  return [data.primaryCareer, data.explorationCareer].filter(Boolean) as CareerId[]
}

export function computeStreak(activeDays: string[]) {
  const set = new Set(activeDays)
  let streak = 0
  const cursor = new Date()
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1)
  while (set.has(dayKey(cursor))) {
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function computeStudentStats(data: StudentData) {
  const selected = getSelectedCareers(data)
  const relevantModules = selected.flatMap((id) => careerMap[id].modules.map((m) => m.id))
  const completedRelevant = data.completedModules.filter((m) => relevantModules.includes(m))
  const overall = relevantModules.length ? Math.round((completedRelevant.length / relevantModules.length) * 100) : 0

  const formal = data.results.filter((r) => r.source === 'assessment')
  const uniqueAssessments = new Set(formal.map((r) => r.assessmentId)).size
  const avgScore = data.results.length
    ? Math.round(data.results.reduce((s, r) => s + (r.score / r.total) * 100, 0) / data.results.length)
    : 0
  const bestScore = data.results.length ? Math.max(...data.results.map((r) => Math.round((r.score / r.total) * 100))) : 0

  const skillsCompleted = selected.flatMap((id) =>
    careerMap[id].modules.filter((m) => data.completedModules.includes(m.id)).map((m) => m.title),
  )

  return {
    selected,
    overall,
    modulesDone: completedRelevant.length,
    modulesTotal: relevantModules.length,
    skillsCompleted,
    assessmentsCompleted: uniqueAssessments,
    attempts: data.results.length,
    avgScore,
    bestScore,
    streak: computeStreak(data.activeDays),
    perCareer: selected.map((id) => ({ id, career: careerMap[id], ...getCareerProgress(id, data.completedModules) })),
  }
}

export function weeklyProgressSeries(data: StudentData, weeks = 8) {
  const selected = getSelectedCareers(data)
  const total = selected.reduce((s, id) => s + careerMap[id].modules.length, 0) || 1
  const relevant = new Set(selected.flatMap((id) => careerMap[id].modules.map((m) => m.id)))
  const now = new Date()
  return Array.from({ length: weeks }, (_, i) => {
    const end = new Date(now)
    end.setDate(end.getDate() - (weeks - 1 - i) * 7)
    const endKey = dayKey(end)
    const done = Object.entries(data.moduleCompletedAt).filter(([id, d]) => relevant.has(id) && d <= endKey).length
    return { week: i === weeks - 1 ? 'This wk' : `W${i + 1}`, progress: Math.round((done / total) * 100) }
  })
}

export function activityHeatmap(activeDays: string[], days = 28) {
  const set = new Set(activeDays)
  return Array.from({ length: days }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (days - 1 - i))
    const key = dayKey(d)
    return { key, active: set.has(key), label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
  })
}

export function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days}d ago`
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
