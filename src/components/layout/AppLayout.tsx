import { NavLink, Outlet } from 'react-router'

import { cn } from '@/lib/utils'

const navigationItems = [
  {
    label: 'Overview',
    path: '/dashboard',
  },
  {
    label: 'Data Explorer',
    path: '/data-explorer',
  },
  {
    label: 'Data Import',
    path: '/data-import',
  },
  {
    label: 'Settings',
    path: '/settings',
  },
]

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-card px-6 py-4">
        <div className="flex flex-wrap items-center gap-6">
          <span className="text-xl font-bold tracking-tight text-primary">InsightBoard</span>

          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2">
            {navigationItems.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  )
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-screen-2xl p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  )
}
