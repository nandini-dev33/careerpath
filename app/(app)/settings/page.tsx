import type { Metadata } from 'next'
import { SettingsView } from '@/components/account/settings-view'

export const metadata: Metadata = { title: 'Settings · CareerPath' }

export default function SettingsPage() {
  return <SettingsView />
}
