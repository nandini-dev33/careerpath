'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { homeByRole } from '@/components/shell/nav-config'
import { useAppStore } from '@/lib/store'
import type { Role } from '@/lib/types'
import { Field, FormAlert, isValidEmail, RoleToggle } from './form-parts'

type Values = { name: string; email: string; institution: string; className: string; rollNo: string; password: string; confirm: string }
type Errors = Partial<Record<keyof Values, string>>

export function SignupForm() {
  const router = useRouter()
  const { signup, hydrated } = useAppStore()
  const [role, setRole] = useState<Role>('student')
  const [values, setValues] = useState<Values>({ name: '', email: '', institution: '', className: '', rollNo: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const set = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => setValues((v) => ({ ...v, [key]: e.target.value }))

  function validate(): Errors {
    const e: Errors = {}
    if (values.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!isValidEmail(values.email)) e.email = 'Enter a valid email address.'
    if (!values.institution.trim()) e.institution = 'Enter your institution.'
    if (!values.className.trim()) e.className = role === 'student' ? 'Enter your class or section.' : 'Enter the class you supervise.'
    if (role === 'student' && !values.rollNo.trim()) e.rollNo = 'Enter your roll number.'
    if (values.password.length < 8) e.password = 'Use at least 8 characters.'
    else if (!/\d/.test(values.password) || !/[a-zA-Z]/.test(values.password)) e.password = 'Include both letters and numbers.'
    if (values.confirm !== values.password) e.confirm = 'Passwords do not match.'
    return e
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return
    setLoading(true)
    setFormError(null)
    const result = await signup({ ...values, role })
    setLoading(false)
    if (result.ok) router.push(role === 'student' ? '/careers' : homeByRole.invigilator)
    else setFormError(result.error)
  }

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">Start planning your career in a few steps.</p>

      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4">
        <RoleToggle value={role} onChange={setRole} />
        <Field id="name" label="Full name" autoComplete="name" placeholder="Aarav Sharma" value={values.name} onChange={set('name')} error={errors.name} />
        <Field id="email" label="Email" type="email" autoComplete="email" placeholder="you@college.edu" value={values.email} onChange={set('email')} error={errors.email} />
        <Field id="institution" label="Institution" autoComplete="organization" placeholder="National Institute of Technology" value={values.institution} onChange={set('institution')} error={errors.institution} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="className"
            label={role === 'student' ? 'Class / Section' : 'Assigned class'}
            placeholder="CSE – Section A"
            value={values.className}
            onChange={set('className')}
            error={errors.className}
          />
          {role === 'student' && (
            <Field id="rollNo" label="Roll number" placeholder="CSE21A001" value={values.rollNo} onChange={set('rollNo')} error={errors.rollNo} />
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="password" label="Password" type="password" autoComplete="new-password" value={values.password} onChange={set('password')} error={errors.password} />
          <Field id="confirm" label="Confirm password" type="password" autoComplete="new-password" value={values.confirm} onChange={set('confirm')} error={errors.confirm} />
        </div>
        <FormAlert message={formError} />
        <Button type="submit" size="lg" className="mt-1 h-10" disabled={loading || !hydrated}>
          {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
