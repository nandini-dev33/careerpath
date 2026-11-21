'use client'

import { useState } from 'react'
import { Building2, CheckCircle2, GraduationCap, Mail, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader, Panel, UserAvatar } from '@/components/common/page'
import { careerMap } from '@/lib/data/careers'
import { computeStudentStats } from '@/lib/stats'
import { useAppStore } from '@/lib/store'

const inputClass =
  'h-10 w-full rounded-lg border bg-card px-3 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30'

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}

export function ProfileView() {
  const { user, data, updateProfile } = useAppStore()
  const [form, setForm] = useState({
    name: user?.name ?? '',
    institution: user?.institution ?? '',
    className: user?.className ?? '',
    rollNo: user?.rollNo ?? '',
    department: user?.department ?? '',
    bio: user?.bio ?? '',
  })
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  if (!user) return null
  const isStudent = user.role === 'student'
  const stats = computeStudentStats(data)

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    setSaved(false)
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (form.name.trim().length < 2) {
      setError('Name must be at least 2 characters.')
      return
    }
    if (!form.institution.trim()) {
      setError('Institution is required.')
      return
    }
    setError(null)
    updateProfile({
      name: form.name.trim(),
      institution: form.institution.trim(),
      className: form.className.trim(),
      rollNo: form.rollNo.trim(),
      department: form.department.trim(),
      bio: form.bio.trim(),
    })
    setSaved(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Profile" description="Manage your personal and academic details." />
      <div className="grid gap-6 lg:grid-cols-3">
        <aside className="flex flex-col gap-6">
          <div className="rounded-xl border bg-card p-6 text-center shadow-xs">
            <UserAvatar name={user.name} className="mx-auto size-20 text-2xl" />
            <h2 className="mt-4 text-lg font-semibold text-foreground">{user.name}</h2>
            <p className="text-sm capitalize text-muted-foreground">{user.role}</p>
            <ul className="mt-5 grid gap-2 text-left text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{user.email}</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="size-4 shrink-0" aria-hidden="true" />
                {user.institution}
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="size-4 shrink-0" aria-hidden="true" />
                {user.className}
              </li>
            </ul>
          </div>
          {isStudent && (
            <Panel title="Learning summary">
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Primary path</dt>
                  <dd className="font-medium text-foreground">{data.primaryCareer ? careerMap[data.primaryCareer].shortTitle : '—'}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Exploration</dt>
                  <dd className="font-medium text-foreground">{data.explorationCareer ? careerMap[data.explorationCareer].shortTitle : '—'}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Progress</dt>
                  <dd className="font-medium text-foreground">{stats.overall}%</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Avg. score</dt>
                  <dd className="font-medium text-foreground">{stats.avgScore}%</dd>
                </div>
              </dl>
            </Panel>
          )}
        </aside>

        <Panel title="Edit profile" className="lg:col-span-2">
          <form onSubmit={submit} className="grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name">
                <input id="name" className={inputClass} value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" />
              </Field>
              <Field id="email" label="Email">
                <input id="email" className={`${inputClass} bg-muted text-muted-foreground`} value={user.email} readOnly aria-readonly="true" />
              </Field>
              <Field id="institution" label="Institution">
                <input id="institution" className={inputClass} value={form.institution} onChange={(e) => set('institution', e.target.value)} />
              </Field>
              <Field id="className" label={isStudent ? 'Class' : 'Assigned class'}>
                <input id="className" className={inputClass} value={form.className} onChange={(e) => set('className', e.target.value)} />
              </Field>
              {isStudent ? (
                <Field id="rollNo" label="Roll number">
                  <input id="rollNo" className={inputClass} value={form.rollNo} onChange={(e) => set('rollNo', e.target.value)} />
                </Field>
              ) : (
                <Field id="department" label="Department">
                  <input id="department" className={inputClass} value={form.department} onChange={(e) => set('department', e.target.value)} />
                </Field>
              )}
            </div>
            <Field id="bio" label="Bio">
              <textarea
                id="bio"
                rows={4}
                className={`${inputClass} h-auto py-2`}
                value={form.bio}
                onChange={(e) => set('bio', e.target.value)}
                placeholder="Tell us about your interests and goals"
              />
            </Field>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="flex items-center justify-end gap-3">
              {saved && (
                <span role="status" className="flex items-center gap-1.5 text-sm text-success">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  Profile saved
                </span>
              )}
              <Button type="submit">
                <Save aria-hidden="true" />
                Save changes
              </Button>
            </div>
          </form>
        </Panel>
      </div>
    </div>
  )
}
