import { ChevronRight, PanelLeft } from 'lucide-react'
import { useLocation } from 'react-router'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ThemeToggle } from '@/components/shared/ThemeToggle'

import { MobileSidebar } from './MobileSidebar'
import { navigationItems } from './navigation'

interface HeaderProps {
  collapsed: boolean
  onToggleSidebar: () => void
}

export function Header({ collapsed, onToggleSidebar }: HeaderProps) {
  const { pathname } = useLocation()

  const currentPage = navigationItems.find((item) => item.path === pathname)

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b bg-card px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <MobileSidebar />

        <Button
          variant="ghost"
          size="icon"
          className="hidden md:inline-flex"
          onClick={onToggleSidebar}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          aria-controls="desktop-sidebar"
        >
          <PanelLeft className="size-5" />
        </Button>

        <Separator
          orientation="vertical"
          className="hidden data-[orientation=vertical]:h-5 sm:block"
        />

        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            <li className="hidden text-muted-foreground sm:block">Workspace</li>

            <li className="hidden sm:block" aria-hidden="true">
              <ChevronRight className="size-4 text-muted-foreground" />
            </li>

            <li className="truncate font-medium" aria-current="page">
              {currentPage?.label ?? 'Page not found'}
            </li>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  )
}
