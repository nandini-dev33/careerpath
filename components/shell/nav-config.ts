import {
  BookOpenCheck,
  ClipboardList,
  Compass,
  LayoutDashboard,
  LineChart,
  Map,
  Route,
  Settings,
  Sparkles,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Role } from '@/lib/types'

export interface NavItem {
  href: string
  label: string
  icon: LucideIcon
}

export const navByRole: Record<Role, { main: NavItem[]; account: NavItem[] }> = {
  student: {
    main: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/careers', label: 'Explore Careers', icon: Compass },
      { href: '/my-paths', label: 'My Career Paths', icon: Route },
      { href: '/roadmap', label: 'Learning Roadmap', icon: Map },
      { href: '/assessments', label: 'Assessments', icon: ClipboardList },
      { href: '/ai-practice', label: 'AI Practice', icon: Sparkles },
      { href: '/progress', label: 'Progress', icon: LineChart },
    ],
    account: [
      { href: '/profile', label: 'Profile', icon: UserRound },
      { href: '/settings', label: 'Settings', icon: Settings },
    ],
  },
  invigilator: {
    main: [
      { href: '/invigilator', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/invigilator/students', label: 'Students', icon: Users },
      { href: '/invigilator/assessments', label: 'Assessment Reports', icon: BookOpenCheck },
      { href: '/careers', label: 'Explore Careers', icon: Compass },
    ],
    account: [
      { href: '/profile', label: 'Profile', icon: UserRound },
      { href: '/settings', label: 'Settings', icon: Settings },
    ],
  },
}

export const homeByRole: Record<Role, string> = {
  student: '/dashboard',
  invigilator: '/invigilator',
}

export function isPathAllowed(role: Role, pathname: string) {
  const { main, account } = navByRole[role]
  return [...main, ...account].some((item) =>
    item.href === '/invigilator' ? pathname === '/invigilator' : pathname === item.href || pathname.startsWith(`${item.href}/`),
  )
}

export function isActive(href: string, pathname: string) {
  if (href === '/invigilator') return pathname === '/invigilator'
  return pathname === href || pathname.startsWith(`${href}/`)
}
