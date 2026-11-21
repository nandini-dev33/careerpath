'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { homeByRole } from '@/components/shell/nav-config'
import { useAppStore } from '@/lib/store'

export function RootRedirect() {
  const { hydrated, user } = useAppStore()
  const router = useRouter()

  useEffect(() => {
    if (hydrated) router.replace(user ? homeByRole[user.role] : '/login')
  }, [hydrated, user, router])

  return (
    <div className="flex min-h-screen items-center justify-center" role="status">
      <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      <span className="sr-only">Loading CareerPath</span>
    </div>
  )
}
