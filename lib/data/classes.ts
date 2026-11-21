import type { ClassGroup, ClassStudent } from '@/lib/types'
import { careerMap } from './careers'

export const classGroups: ClassGroup[] = [
  { id: 'cse-a', name: 'CSE – Section A', semester: 'Semester 5' },
  { id: 'cse-b', name: 'CSE – Section B', semester: 'Semester 5' },
]

export const classStudents: ClassStudent[] = [
  {
    id: 's1', name: 'Aarav Sharma', email: 'aarav.sharma@college.edu', rollNo: 'CSE21A001', classId: 'cse-a',
    primaryCareer: 'ai-ml', explorationCareer: 'web-dev',
    completedModules: ['ai-python', 'ai-math', 'ai-data', 'web-html'],
    assessmentScores: [{ title: 'AI & ML Fundamentals', score: 83 }, { title: 'Web Development Core', score: 67 }],
    streak: 6, lastActive: '2026-11-18', weeklyProgress: [8, 15, 24, 31, 38, 44],
  },
  {
    id: 's2', name: 'Diya Patel', email: 'diya.patel@college.edu', rollNo: 'CSE21A002', classId: 'cse-a',
    primaryCareer: 'data-science', explorationCareer: 'ui-ux',
    completedModules: ['ds-excel', 'ds-sql', 'ds-stats', 'ds-python', 'ux-principles', 'ux-research'],
    assessmentScores: [{ title: 'Data Analytics Essentials', score: 100 }, { title: 'UI/UX Design Principles', score: 83 }],
    streak: 14, lastActive: '2026-11-18', weeklyProgress: [12, 22, 35, 46, 58, 67],
  },
  {
    id: 's3', name: 'Rohan Verma', email: 'rohan.verma@college.edu', rollNo: 'CSE21A003', classId: 'cse-a',
    primaryCareer: 'cybersecurity', explorationCareer: 'cloud',
    completedModules: ['cy-network'],
    assessmentScores: [{ title: 'Cybersecurity Foundations', score: 33 }],
    streak: 0, lastActive: '2026-11-04', weeklyProgress: [2, 4, 6, 8, 8, 8],
  },
  {
    id: 's4', name: 'Ananya Iyer', email: 'ananya.iyer@college.edu', rollNo: 'CSE21A004', classId: 'cse-a',
    primaryCareer: 'web-dev', explorationCareer: 'ui-ux',
    completedModules: ['web-html', 'web-js', 'web-react', 'web-next', 'ux-principles'],
    assessmentScores: [{ title: 'Web Development Core', score: 100 }, { title: 'UI/UX Design Principles', score: 67 }],
    streak: 9, lastActive: '2026-11-17', weeklyProgress: [10, 18, 27, 35, 44, 50],
  },
  {
    id: 's5', name: 'Kabir Singh', email: 'kabir.singh@college.edu', rollNo: 'CSE21A005', classId: 'cse-a',
    primaryCareer: 'cloud', explorationCareer: 'cybersecurity',
    completedModules: ['cl-basics', 'cl-core'],
    assessmentScores: [{ title: 'Cloud Computing Basics', score: 50 }],
    streak: 2, lastActive: '2026-11-15', weeklyProgress: [3, 6, 10, 13, 15, 17],
  },
  {
    id: 's6', name: 'Meera Nair', email: 'meera.nair@college.edu', rollNo: 'CSE21A006', classId: 'cse-a',
    primaryCareer: 'ai-ml', explorationCareer: 'data-science',
    completedModules: ['ai-python', 'ai-math', 'ai-data', 'ai-ml-core', 'ai-dl', 'ds-excel', 'ds-sql'],
    assessmentScores: [{ title: 'AI & ML Fundamentals', score: 100 }, { title: 'Data Analytics Essentials', score: 83 }],
    streak: 21, lastActive: '2026-11-18', weeklyProgress: [14, 26, 38, 49, 60, 70],
  },
  {
    id: 's7', name: 'Ishaan Gupta', email: 'ishaan.gupta@college.edu', rollNo: 'CSE21B001', classId: 'cse-b',
    primaryCareer: 'web-dev', explorationCareer: 'cloud',
    completedModules: ['web-html', 'web-js', 'cl-basics'],
    assessmentScores: [{ title: 'Web Development Core', score: 67 }],
    streak: 4, lastActive: '2026-11-16', weeklyProgress: [5, 10, 14, 19, 22, 25],
  },
  {
    id: 's8', name: 'Saanvi Reddy', email: 'saanvi.reddy@college.edu', rollNo: 'CSE21B002', classId: 'cse-b',
    primaryCareer: 'ui-ux', explorationCareer: 'web-dev',
    completedModules: ['ux-principles', 'ux-research', 'ux-figma', 'ux-proto', 'web-html'],
    assessmentScores: [{ title: 'UI/UX Design Principles', score: 83 }, { title: 'Web Development Core', score: 50 }],
    streak: 11, lastActive: '2026-11-18', weeklyProgress: [9, 17, 25, 33, 38, 42],
  },
  {
    id: 's9', name: 'Arjun Mehta', email: 'arjun.mehta@college.edu', rollNo: 'CSE21B003', classId: 'cse-b',
    primaryCareer: 'data-science', explorationCareer: 'ai-ml',
    completedModules: [],
    assessmentScores: [],
    streak: 0, lastActive: '2026-10-28', weeklyProgress: [0, 0, 0, 0, 0, 0],
  },
  {
    id: 's10', name: 'Priya Desai', email: 'priya.desai@college.edu', rollNo: 'CSE21B004', classId: 'cse-b',
    primaryCareer: 'cybersecurity', explorationCareer: 'ai-ml',
    completedModules: ['cy-network', 'cy-linux', 'cy-principles', 'cy-websec', 'ai-python'],
    assessmentScores: [{ title: 'Cybersecurity Foundations', score: 83 }, { title: 'AI & ML Fundamentals', score: 50 }],
    streak: 7, lastActive: '2026-11-17', weeklyProgress: [7, 15, 23, 30, 36, 42],
  },
  {
    id: 's11', name: 'Vihaan Joshi', email: 'vihaan.joshi@college.edu', rollNo: 'CSE21B005', classId: 'cse-b',
    primaryCareer: 'cloud', explorationCareer: 'web-dev',
    completedModules: ['cl-basics'],
    assessmentScores: [{ title: 'Cloud Computing Basics', score: 33 }],
    streak: 1, lastActive: '2026-11-10', weeklyProgress: [2, 4, 5, 7, 8, 8],
  },
  {
    id: 's12', name: 'Kavya Krishnan', email: 'kavya.krishnan@college.edu', rollNo: 'CSE21B006', classId: 'cse-b',
    primaryCareer: 'ai-ml', explorationCareer: 'cloud',
    completedModules: ['ai-python', 'ai-math', 'ai-data', 'cl-basics', 'cl-core'],
    assessmentScores: [{ title: 'AI & ML Fundamentals', score: 67 }, { title: 'Cloud Computing Basics', score: 83 }],
    streak: 5, lastActive: '2026-11-18', weeklyProgress: [6, 13, 21, 29, 36, 42],
  },
]

export const PROGRESS_RISK_THRESHOLD = 25

export function getStudentProgress(student: ClassStudent) {
  const total =
    careerMap[student.primaryCareer].modules.length + careerMap[student.explorationCareer].modules.length
  return Math.round((student.completedModules.length / total) * 100)
}

export function getStudentAvgScore(student: ClassStudent) {
  if (!student.assessmentScores.length) return 0
  return Math.round(student.assessmentScores.reduce((s, a) => s + a.score, 0) / student.assessmentScores.length)
}

export function isFallingBehind(student: ClassStudent) {
  return getStudentProgress(student) < PROGRESS_RISK_THRESHOLD || (student.assessmentScores.length > 0 && getStudentAvgScore(student) < 50)
}

export function getStudent(id: string) {
  return classStudents.find((s) => s.id === id)
}
