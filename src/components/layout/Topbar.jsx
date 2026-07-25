import ThemeToggle from './ThemeToggle'
import { useAuth } from '../../store/AuthContext'

export default function Topbar() {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-700 px-4 lg:px-6 h-16 flex items-center gap-4">
      <div className="flex-1" />

      <ThemeToggle />

      {/* User info */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {user?.name?.[0] ?? 'A'}
        </div>
        <div className="hidden sm:block text-right">
          <div className="text-xs font-semibold text-gray-700 dark:text-slate-200">{user?.name ?? 'Admin'}</div>
          <div className="text-[10px] text-gray-400 dark:text-slate-500">{user?.role ?? 'Store Manager'}</div>
        </div>
      </div>
    </header>
  )
}
