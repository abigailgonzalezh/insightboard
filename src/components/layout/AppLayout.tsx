import { useState } from 'react'
import { Outlet } from 'react-router'

import { Header } from './Header'
import { Sidebar } from './Sidebar'

import { cn } from '@/lib/utils'

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      {/* Desktop sidebar */}
      <aside
        id="desktop-sidebar"
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0 border-r md:block',
          'transition-[width] duration-200 motion-reduce:transition-none',
          collapsed ? 'w-20' : 'w-64',
        )}
      >
        <Sidebar collapsed={collapsed} />
      </aside>

      {/* Main application area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed((previous) => !previous)}
        />

        <main
          id="main-content"
          className="mx-auto w-full max-w-screen-2xl flex-1 p-4 sm:p-6 lg:p-8"
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
