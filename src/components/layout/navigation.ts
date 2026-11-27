import { LayoutDashboard, Table2, Upload, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface NavigationItem {
  label: string
  path: string
  icon: LucideIcon
}

export const navigationItems: NavigationItem[] = [
  {
    label: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Data Explorer',
    path: '/data-explorer',
    icon: Table2,
  },
  {
    label: 'Data Import',
    path: '/data-import',
    icon: Upload,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]
