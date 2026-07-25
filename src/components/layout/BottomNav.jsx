import { NavLink } from 'react-router-dom'

const NAV = [
  { to: '/',       label: 'Dashboard', icon: '📊' },
  { to: '/orders', label: 'Orders',    icon: '📦' },
]

export default function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-700 flex">
      {NAV.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 transition-colors ${
              isActive
                ? 'text-brand'
                : 'text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300'
            }`
          }
        >
          <span className="text-2xl leading-none">{icon}</span>
          <span className="text-[10px] font-semibold">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
