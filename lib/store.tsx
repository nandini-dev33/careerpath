'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ActivityItem, AssessmentResult, CareerId, Role, UserProfile, UserSettings } from '@/lib/types'
import { careerMap } from '@/lib/data/careers'

const STORAGE_KEY = 'careerpath:v1'

export interface StudentData {
  primaryCareer: CareerId | null
  explorationCareer: CareerId | null
  completedModules: string[]
  moduleCompletedAt: Record<string, string>
  results: AssessmentResult[]
  activity: ActivityItem[]
  activeDays: string[]
}

interface Account {
  profile: UserProfile
  passwordHash: string
}

interface PersistedState {
  session: string | null
  accounts: Record<string, Account>
  studentData: Record<string, StudentData>
  settings: Record<string, UserSettings>
}

export const DEMO_ACCOUNTS: Record<Role, { email: string; password: string }> = {
  student: { email: 'student@careerpath.edu', password: 'demo1234' },
  invigilator: { email: 'invigilator@careerpath.edu', password: 'demo1234' },
}

const defaultSettings: UserSettings = {
  emailNotifications: true,
  weeklyReport: true,
  studyReminders: false,
  showOnLeaderboard: true,
}

const emptyStudentData: StudentData = {
  primaryCareer: null,
  explorationCareer: null,
  completedModules: [],
  moduleCompletedAt: {},
  results: [],
  activity: [],
  activeDays: [],
}

export function dayKey(date = new Date()) {
  const d = new Date(date)
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function daysAgo(n: number) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d
}

async function hashPassword(password: string) {
  const bytes = new TextEncoder().encode(`careerpath:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const uid = () => Math.random().toString(36).slice(2, 10)

async function createSeedState(): Promise<PersistedState> {
  const passwordHash = await hashPassword('demo1234')
  const completed = ['ai-python', 'ai-math', 'ai-data', 'web-html']
  return {
    session: null,
    accounts: {
      [DEMO_ACCOUNTS.student.email]: {
        passwordHash,
        profile: {
          name: 'Aarav Sharma',
          email: DEMO_ACCOUNTS.student.email,
          role: 'student',
          institution: 'National Institute of Technology',
          className: 'CSE – Section A',
          rollNo: 'CSE21A001',
          department: 'Computer Science & Engineering',
          bio: 'Third-year CSE student interested in machine learning and building useful products.',
        },
      },
      [DEMO_ACCOUNTS.invigilator.email]: {
        passwordHash,
        profile: {
          name: 'Dr. Neha Kapoor',
          email: DEMO_ACCOUNTS.invigilator.email,
          role: 'invigilator',
          institution: 'National Institute of Technology',
          className: 'CSE – Sections A & B',
          department: 'Computer Science & Engineering',
          bio: 'Assistant Professor and faculty mentor for Semester 5 CSE students.',
        },
      },
    },
    studentData: {
      [DEMO_ACCOUNTS.student.email]: {
        primaryCareer: 'ai-ml',
        explorationCareer: 'web-dev',
        completedModules: completed,
        moduleCompletedAt: {
          'ai-python': dayKey(daysAgo(20)),
          'ai-math': dayKey(daysAgo(12)),
          'web-html': dayKey(daysAgo(6)),
          'ai-data': dayKey(daysAgo(2)),
        },
        results: [
          { id: uid(), assessmentId: 'as-web-dev', careerId: 'web-dev', title: 'Web Development Core', score: 4, total: 6, date: daysAgo(9).toISOString(), source: 'assessment' },
          { id: uid(), assessmentId: 'ai-Python', careerId: null, title: 'AI Practice · Python (Medium)', score: 4, total: 5, date: daysAgo(4).toISOString(), source: 'ai-practice' },
          { id: uid(), assessmentId: 'as-ai-ml', careerId: 'ai-ml', title: 'AI & ML Fundamentals', score: 5, total: 6, date: daysAgo(1).toISOString(), source: 'assessment' },
        ],
        activity: [
          { id: uid(), type: 'assessment', text: 'Scored 5/6 in AI & ML Fundamentals', date: daysAgo(1).toISOString() },
          { id: uid(), type: 'module', text: 'Completed Data Analysis module', date: daysAgo(2).toISOString() },
          { id: uid(), type: 'ai-practice', text: 'Practiced 5 AI-generated Python questions', date: daysAgo(4).toISOString() },
          { id: uid(), type: 'module', text: 'Completed HTML & CSS Foundations', date: daysAgo(6).toISOString() },
          { id: uid(), type: 'career', text: 'Selected Web Development as exploration path', date: daysAgo(22).toISOString() },
        ],
        activeDays: [0, 1, 2, 3, 4, 6, 9, 12, 20].map((n) => dayKey(daysAgo(n))),
      },
    },
    settings: {},
  }
}

interface SignupInput {
  name: string
  email: string
  password: string
  role: Role
  institution: string
  className: string
  rollNo?: string
}

interface StoreValue {
  hydrated: boolean
  user: UserProfile | null
  data: StudentData
  settings: UserSettings
  login: (email: string, password: string, role: Role) => Promise<{ ok: true } | { ok: false; error: string }>
  signup: (input: SignupInput) => Promise<{ ok: true } | { ok: false; error: string }>
  logout: () => void
  selectCareer: (slot: 'primary' | 'exploration', id: CareerId) => void
  clearCareer: (slot: 'primary' | 'exploration') => void
  toggleModule: (moduleId: string) => void
  recordResult: (result: Omit<AssessmentResult, 'id' | 'date'>) => void
  updateProfile: (patch: Partial<Pick<UserProfile, 'name' | 'institution' | 'className' | 'rollNo' | 'department' | 'bio'>>) => void
  updateSettings: (patch: Partial<UserSettings>) => void
  resetProgress: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState | null>(null)

  useEffect(() => {
    let cancelled = false
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null
    if (raw) {
      try {
        setState(JSON.parse(raw))
        return
      } catch {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    }
    createSeedState().then((seed) => {
      if (!cancelled) setState(seed)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (state) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const email = state?.session ?? null
  const user = email ? (state?.accounts[email]?.profile ?? null) : null
  const data = (email && state?.studentData[email]) || emptyStudentData
  const settings = (email && state?.settings[email]) || defaultSettings

  const updateStudent = useCallback(
    (fn: (d: StudentData) => StudentData) => {
      setState((s) => {
        if (!s || !s.session) return s
        const current = s.studentData[s.session] ?? emptyStudentData
        const next = fn(current)
        const today = dayKey()
        if (!next.activeDays.includes(today)) next.activeDays = [today, ...next.activeDays]
        return { ...s, studentData: { ...s.studentData, [s.session]: next } }
      })
    },
    [],
  )

  const pushActivity = (d: StudentData, type: ActivityItem['type'], text: string): ActivityItem[] =>
    [{ id: uid(), type, text, date: new Date().toISOString() }, ...d.activity].slice(0, 30)

  const login = useCallback<StoreValue['login']>(
    async (rawEmail, password, role) => {
      if (!state) return { ok: false, error: 'Still loading, please try again.' }
      const key = rawEmail.trim().toLowerCase()
      const account = state.accounts[key]
      if (!account || account.passwordHash !== (await hashPassword(password))) {
        return { ok: false, error: 'Invalid email or password.' }
      }
      if (account.profile.role !== role) {
        return { ok: false, error: `This account is registered as ${account.profile.role === 'student' ? 'a student' : 'an invigilator'}.` }
      }
      setState((s) => (s ? { ...s, session: key } : s))
      return { ok: true }
    },
    [state],
  )

  const signup = useCallback<StoreValue['signup']>(
    async (input) => {
      if (!state) return { ok: false, error: 'Still loading, please try again.' }
      const key = input.email.trim().toLowerCase()
      if (state.accounts[key]) return { ok: false, error: 'An account with this email already exists.' }
      const passwordHash = await hashPassword(input.password)
      setState((s) =>
        s
          ? {
              ...s,
              session: key,
              accounts: {
                ...s.accounts,
                [key]: {
                  passwordHash,
                  profile: {
                    name: input.name.trim(),
                    email: key,
                    role: input.role,
                    institution: input.institution.trim(),
                    className: input.className.trim(),
                    rollNo: input.rollNo?.trim() || undefined,
                  },
                },
              },
              studentData:
                input.role === 'student'
                  ? { ...s.studentData, [key]: { ...emptyStudentData, activeDays: [dayKey()] } }
                  : s.studentData,
            }
          : s,
      )
      return { ok: true }
    },
    [state],
  )

  const logout = useCallback(() => setState((s) => (s ? { ...s, session: null } : s)), [])

  const selectCareer = useCallback<StoreValue['selectCareer']>(
    (slot, id) =>
      updateStudent((d) => {
        const key = slot === 'primary' ? 'primaryCareer' : 'explorationCareer'
        const otherKey = slot === 'primary' ? 'explorationCareer' : 'primaryCareer'
        return {
          ...d,
          [key]: id,
          [otherKey]: d[otherKey] === id ? d[key] : d[otherKey],
          activity: pushActivity(d, 'career', `Selected ${careerMap[id].title} as ${slot} path`),
        }
      }),
    [updateStudent],
  )

  const clearCareer = useCallback<StoreValue['clearCareer']>(
    (slot) =>
      updateStudent((d) => ({
        ...d,
        [slot === 'primary' ? 'primaryCareer' : 'explorationCareer']: null,
      })),
    [updateStudent],
  )

  const toggleModule = useCallback(
    (moduleId: string) =>
      updateStudent((d) => {
        const done = d.completedModules.includes(moduleId)
        const mod = Object.values(careerMap)
          .flatMap((c) => c.modules)
          .find((m) => m.id === moduleId)
        const completedAt = { ...d.moduleCompletedAt }
        if (done) delete completedAt[moduleId]
        else completedAt[moduleId] = dayKey()
        return {
          ...d,
          completedModules: done ? d.completedModules.filter((m) => m !== moduleId) : [...d.completedModules, moduleId],
          moduleCompletedAt: completedAt,
          activity: done ? d.activity : pushActivity(d, 'module', `Completed ${mod?.title ?? 'a module'} module`),
        }
      }),
    [updateStudent],
  )

  const recordResult = useCallback<StoreValue['recordResult']>(
    (result) =>
      updateStudent((d) => ({
        ...d,
        results: [...d.results, { ...result, id: uid(), date: new Date().toISOString() }],
        activity: pushActivity(
          d,
          result.source === 'ai-practice' ? 'ai-practice' : 'assessment',
          `Scored ${result.score}/${result.total} in ${result.title}`,
        ),
      })),
    [updateStudent],
  )

  const updateProfile = useCallback<StoreValue['updateProfile']>(
    (patch) =>
      setState((s) => {
        if (!s?.session) return s
        const acc = s.accounts[s.session]
        return { ...s, accounts: { ...s.accounts, [s.session]: { ...acc, profile: { ...acc.profile, ...patch } } } }
      }),
    [],
  )

  const updateSettings = useCallback<StoreValue['updateSettings']>(
    (patch) =>
      setState((s) => {
        if (!s?.session) return s
        return { ...s, settings: { ...s.settings, [s.session]: { ...(s.settings[s.session] ?? defaultSettings), ...patch } } }
      }),
    [],
  )

  const resetProgress = useCallback(
    () =>
      setState((s) => {
        if (!s?.session) return s
        return { ...s, studentData: { ...s.studentData, [s.session]: { ...emptyStudentData, activeDays: [dayKey()] } } }
      }),
    [],
  )

  const value = useMemo<StoreValue>(
    () => ({
      hydrated: state !== null,
      user,
      data,
      settings,
      login,
      signup,
      logout,
      selectCareer,
      clearCareer,
      toggleModule,
      recordResult,
      updateProfile,
      updateSettings,
      resetProgress,
    }),
    [state, user, data, settings, login, signup, logout, selectCareer, clearCareer, toggleModule, recordResult, updateProfile, updateSettings, resetProgress],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useAppStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}
