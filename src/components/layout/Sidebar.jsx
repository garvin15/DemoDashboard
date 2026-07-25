import { NavLink } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'

const NAV = [
  { to: '/',       label: 'Dashboard', icon: '📊' },
  { to: '/orders', label: 'Orders',    icon: '📦' },
]

export default function Sidebar() {
  const { logout } = useAuth()

  return (
    <aside className="fixed top-0 left-0 h-full w-16 z-40 bg-wood flex flex-col">
      {/* Brand icon */}
      <div className="flex items-center justify-center py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
          ⚡
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {NAV.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={label}
            className={({ isActive }) =>
              ['side-link', '!justify-center', '!px-2', '!gap-0', isActive ? 'active' : ''].filter(Boolean).join(' ')
            }
          >
            <span className="text-xl">{icon}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button
        onClick={logout}
        title="Sign out"
        aria-label="Sign out"
        className="flex items-center justify-center p-4 border-t border-white/10 text-white/50 hover:text-white transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      </button>
    </aside>
  )
}
