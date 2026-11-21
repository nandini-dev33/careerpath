'use client'

import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, Loader2, Menu, X } from 'lucide-react'
import { Logo } from '@/components/common/logo'
import { UserAvatar } from '@/components/common/page'
import { useAppStore } from '@/lib/store'
import { homeByRole, isPathAllowed } from './nav-config'
import { SidebarContent } from './sidebar'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { hydrated, user } = useAppStore()
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const allowed = user ? isPathAllowed(user.role, pathname) : false

  useEffect(() => {
    if (!hydrated) return
    if (!user) router.replace('/login')
    else if (!allowed) router.replace(homeByRole[user.role])
  }, [hydrated, user, allowed, router])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  if (!hydrated || !user || !allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status">
        <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
        <span className="sr-only">Loading CareerPath</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          />
          <div className="relative h-full w-72 max-w-[85%] shadow-xl">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-md p-1.5 text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-card/90 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-md p-2 text-foreground hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
            <span className="sr-only">Open menu</span>
          </button>
          <Logo className="lg:hidden" />
          <div className="hidden min-w-0 lg:block">
            <p className="truncate text-sm text-muted-foreground">
              {user.institution} · <span className="text-foreground">{user.className}</span>
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden rounded-full bg-secondary px-2.5 py-1 text-xs font-medium capitalize text-primary sm:inline-flex">
              {user.role} view
            </span>
            <button type="button" className="relative rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="size-5" aria-hidden="true" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-chart-2" aria-hidden="true" />
              <span className="sr-only">Notifications</span>
            </button>
            <UserAvatar name={user.name} />
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  )
}
