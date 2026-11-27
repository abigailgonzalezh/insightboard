import { ChartNoAxesCombined } from 'lucide-react'
import { Link, NavLink } from 'react-router'

import { Separator } from '@/components/ui/separator'
import { navigationItems } from './navigation'
import { cn } from '@/lib/utils'

interface SidebarProps {
  collapsed?: boolean
  onNavigate?: () => void
}

export function Sidebar({ collapsed = false, onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-card">
      {/* Brand */}
      <div
        className={cn('flex h-16 items-center border-b px-4', collapsed && 'justify-center px-2')}
      >
        <Link
          to="/dashboard"
          onClick={onNavigate}
          aria-label="InsightBoard home"
          className="flex items-center gap-3"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ChartNoAxesCombined className="size-5" />
          </div>

          {!collapsed && <span className="text-lg font-bold tracking-tight">InsightBoard</span>}
        </Link>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex-1 space-y-1 overflow-y-auto p-3">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Workspace
          </p>
        )}

        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            aria-label={label}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                collapsed && 'justify-center px-0',
              )
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />

            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Workspace footer */}
      <div className="p-3">
        <Separator className="mb-4" />

        <div
          className={cn(
            'flex items-center gap-3 rounded-lg p-2',
            collapsed && 'justify-center p-0',
          )}
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            DW
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Demo workspace</p>

              <p className="text-xs text-muted-foreground">Sample data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
