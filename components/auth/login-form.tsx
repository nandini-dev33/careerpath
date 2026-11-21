'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { homeByRole } from '@/components/shell/nav-config'
import { DEMO_ACCOUNTS, useAppStore } from '@/lib/store'
import type { Role } from '@/lib/types'
import { Field, FormAlert, isValidEmail, RoleToggle } from './form-parts'

export function LoginForm() {
  const router = useRouter()
  const { login, hydrated } = useAppStore()
  const [role, setRole] = useState<Role>('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit(e: string, p: string, r: Role) {
    setFormError(null)
    setLoading(true)
    const result = await login(e, p, r)
    setLoading(false)
    if (result.ok) router.push(homeByRole[r])
    else setFormError(result.error)
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const next: typeof errors = {}
    if (!isValidEmail(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    setErrors(next)
    if (Object.keys(next).length === 0) submit(email, password, role)
  }

  function demoLogin(r: Role) {
    setRole(r)
    setEmail(DEMO_ACCOUNTS[r].email)
    setPassword(DEMO_ACCOUNTS[r].password)
    setErrors({})
    submit(DEMO_ACCOUNTS[r].email, DEMO_ACCOUNTS[r].password, r)
  }

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">Log in to continue your learning journey.</p>

      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5">
        <RoleToggle value={role} onChange={setRole} />
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@college.edu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <FormAlert message={formError} />
        <Button type="submit" size="lg" className="h-10" disabled={loading || !hydrated}>
          {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
          Log in as {role === 'student' ? 'Student' : 'Invigilator'}
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        Or try a demo account
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button type="button" variant="outline" className="h-10" disabled={loading || !hydrated} onClick={() => demoLogin('student')}>
          <PlayCircle aria-hidden="true" />
          Demo Student
        </Button>
        <Button type="button" variant="outline" className="h-10" disabled={loading || !hydrated} onClick={() => demoLogin('invigilator')}>
          <PlayCircle aria-hidden="true" />
          Demo Invigilator
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Demo password: <span className="font-mono text-foreground">demo1234</span>
      </p>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to CareerPath?{' '}
        <Link href="/signup" className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  )
}
