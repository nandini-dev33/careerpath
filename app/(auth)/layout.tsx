import { BarChart3, ClipboardCheck, Map, Sparkles } from 'lucide-react'
import { Logo } from '@/components/common/logo'

const highlights = [
  { icon: Map, title: 'Structured roadmaps', text: 'Beginner to advanced modules for six in-demand careers.' },
  { icon: ClipboardCheck, title: 'Skill assessments', text: 'MCQ tests with instant scoring and explanations.' },
  { icon: Sparkles, title: 'AI practice', text: 'Generate practice questions on any topic and difficulty.' },
  { icon: BarChart3, title: 'Progress insights', text: 'Track streaks, milestones and class-wide performance.' },
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-sidebar p-10 text-sidebar-foreground lg:flex">
        <Logo inverted />
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white text-balance">
            Find your career path. Build the skills to get there.
          </h2>
          <p className="mt-3 text-sidebar-foreground/80 text-pretty">
            CareerPath guides college students from choosing a career to mastering the skills it needs, while giving
            faculty clear visibility into class progress.
          </p>
          <ul className="mt-8 grid gap-5">
            {highlights.map((h) => (
              <li key={h.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent text-sidebar-primary">
                  <h.icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium text-white">{h.title}</p>
                  <p className="text-sm text-sidebar-foreground/75">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-sidebar-foreground/60">Minor project prototype · Uses local demo data</p>
      </aside>
      <main className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
