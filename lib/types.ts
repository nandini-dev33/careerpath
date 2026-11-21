export type Role = 'student' | 'invigilator'

export type Level = 'Beginner' | 'Intermediate' | 'Advanced'

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type CareerId = 'ai-ml' | 'data-science' | 'web-dev' | 'cybersecurity' | 'cloud' | 'ui-ux'

export type ResourceType = 'video' | 'article' | 'course' | 'docs'

export interface Resource {
  title: string
  provider: string
  type: ResourceType
  url: string
}

export interface RoadmapModule {
  id: string
  title: string
  level: Level
  description: string
  duration: string
  topics: string[]
  resources: Resource[]
}

export interface Career {
  id: CareerId
  title: string
  shortTitle: string
  tagline: string
  description: string
  introduction: string
  skills: string[]
  opportunities: string[]
  salaryRange: string
  demand: 'Very High' | 'High' | 'Growing'
  modules: RoadmapModule[]
}

export interface Question {
  id: string
  question: string
  options: [string, string, string, string]
  answer: number
  explanation: string
  topic: string
}

export interface Assessment {
  id: string
  careerId: CareerId
  title: string
  description: string
  durationMinutes: number
  questions: Question[]
}

export interface AssessmentResult {
  id: string
  assessmentId: string
  careerId: CareerId | null
  title: string
  score: number
  total: number
  date: string
  source: 'assessment' | 'ai-practice'
}

export interface ActivityItem {
  id: string
  type: 'module' | 'assessment' | 'career' | 'ai-practice' | 'profile'
  text: string
  date: string
}

export interface UserProfile {
  name: string
  email: string
  role: Role
  institution: string
  className: string
  rollNo?: string
  department?: string
  bio?: string
}

export interface UserSettings {
  emailNotifications: boolean
  weeklyReport: boolean
  studyReminders: boolean
  showOnLeaderboard: boolean
}

export interface ClassStudent {
  id: string
  name: string
  email: string
  rollNo: string
  classId: string
  primaryCareer: CareerId
  explorationCareer: CareerId
  completedModules: string[]
  assessmentScores: { title: string; score: number }[]
  streak: number
  lastActive: string
  weeklyProgress: number[]
}

export interface ClassGroup {
  id: string
  name: string
  semester: string
}
