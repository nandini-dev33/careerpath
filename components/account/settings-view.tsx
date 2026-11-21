'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PageHeader, Panel } from '@/components/common/page'
import { useAppStore } from '@/lib/store'
import type { UserSettings } from '@/lib/types'
import { cn } from '@/lib/utils'

function Toggle({ id, label, description, checked, onChange }: { id: string; label: string; description: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <div>
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        <p id={`${id}-desc`} className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={`${id}-desc`}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          checked ? 'bg-primary' : 'bg-muted-foreground/30',
        )}
      >
        <span className={cn('inline-block size-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-5' : 'translate-x-0.5')} />
      </button>
    </div>
  )
}

const OPTIONS: { key: keyof UserSettings; label: string; description: string }[] = [
  { key: 'emailNotifications', label: 'Email notifications', description: 'Receive updates about new modules and assessments.' },
  { key: 'weeklyReport', label: 'Weekly progress report', description: 'Get a summary of your weekly learning every Monday.' },
  { key: 'studyReminders', label: 'Study reminders', description: 'Daily reminders to keep your learning streak alive.' },
  { key: 'showOnLeaderboard', label: 'Show on class leaderboard', description: 'Allow classmates to see your progress ranking.' },
]

export function SettingsView() {
  const { user, settings, updateSettings, resetProgress, logout } = useAppStore()
  const router = useRouter()
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <PageHeader title="Settings" description="Manage notifications, privacy and account preferences." />

      <Panel title="Notifications & privacy">
        <div className="divide-y">
          {OPTIONS.map((o) => (
            <Toggle
              key={o.key}
              id={o.key}
              label={o.label}
              description={o.description}
              checked={settings[o.key]}
              onChange={(v) => updateSettings({ [o.key]: v })}
            />
          ))}
        </div>
      </Panel>

      {user?.role === 'student' && (
        <Panel title="Learning data" description="Reset your career selections, completed modules and assessment history.">
          <div className="flex flex-wrap items-center gap-3">
            {confirmReset ? (
              <>
                <Button
                  variant="destructive"
                  onClick={() => {
                    resetProgress()
                    setConfirmReset(false)
                    setResetDone(true)
                  }}
                >
                  Yes, reset everything
                </Button>
                <Button variant="outline" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => { setConfirmReset(true); setResetDone(false) }}>
                <RotateCcw aria-hidden="true" />
                Reset progress
              </Button>
            )}
            {resetDone && <span role="status" className="text-sm text-success">Progress has been reset.</span>}
          </div>
        </Panel>
      )}

      <Panel title="Session">
        <Button
          variant="outline"
          onClick={() => {
            logout()
            router.replace('/login')
          }}
        >
          <LogOut aria-hidden="true" />
          Sign out
        </Button>
      </Panel>
    </div>
  )
}
