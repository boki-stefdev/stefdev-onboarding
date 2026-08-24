import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'

export function Layout() {
  return (
    <div className="flex min-h-screen bg-stef-50">
      <Sidebar />
      <main className="flex-1 min-w-0">
        <div className="p-8 lg:p-10 xl:p-12 w-full max-w-[1400px]">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
