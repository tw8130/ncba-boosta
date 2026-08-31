import type { ReactNode } from 'react'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { Sidebar } from './Sidebar'

export function AppShell({
  title,
  back,
  nav = true,
  children,
}: {
  title: string
  back?: boolean
  nav?: boolean
  children: ReactNode
}) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      {nav && <Sidebar />}
      <div className="flex-1 flex flex-col min-h-screen">
        <div className="lg:hidden">
          <Header title={title} back={back} />
        </div>
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-4 pb-8 lg:px-8 lg:py-8">{children}</main>
        {nav && (
          <div className="lg:hidden">
            <BottomNav />
          </div>
        )}
      </div>
    </div>
  )
}
