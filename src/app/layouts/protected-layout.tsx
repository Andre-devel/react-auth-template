import { Outlet } from 'react-router-dom'

export function ProtectedLayout() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border h-14 flex items-center px-4">
        <span className="font-semibold text-foreground">React Auth Template</span>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  )
}
