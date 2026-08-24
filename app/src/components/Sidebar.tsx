import { Link, useLocation } from 'react-router-dom'
import { navGroups, getLessonPath } from '../config/navigation'
import { useProgress } from '../hooks/useProgress'
import { allLessons } from '../content/registry'

export function Sidebar() {
  const location = useLocation()
  const { isComplete } = useProgress()

  return (
    <aside className="w-72 shrink-0 border-r border-stef-200 bg-white/80 backdrop-blur-sm h-screen sticky top-0 overflow-y-auto">
      <div className="p-5 border-b border-stef-100">
        <Link to="/" className="block">
          <img
            src="/stefdev-logo.png"
            alt="stefdev"
            className="h-10 w-auto max-w-full object-contain object-left"
          />
          <span className="text-xs text-stef-600/70 block mt-2 font-medium">
            Onboarding Academy
          </span>
        </Link>
      </div>

      <nav className="p-3 space-y-6">
        {navGroups.map((group) => (
          <div key={group.id}>
            <p className="text-xs font-semibold text-stef-600/60 uppercase tracking-wider px-2 mb-2">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const path = getLessonPath(item.track, item.slug)
                const active = location.pathname === path
                const lessonId = `${item.track}/${item.slug}`
                const done = isComplete(lessonId)

                return (
                  <li key={path}>
                    <Link
                      to={path}
                      className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                        active
                          ? 'bg-stef-100 text-stef-700 font-medium'
                          : 'text-slate-600 hover:text-stef-800 hover:bg-stef-50'
                      }`}
                    >
                      <span
                        className={`w-4 text-xs shrink-0 ${
                          done ? 'text-emerald-600' : 'text-stef-300'
                        }`}
                      >
                        {done ? '✓' : '·'}
                      </span>
                      <span className="truncate">{item.title}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-stef-100 text-xs text-slate-500">
        {allLessons.length} lekcija • progress lokalno u browseru
      </div>
    </aside>
  )
}
