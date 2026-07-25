import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/AuthContext'
import ThemeToggle from '../components/layout/ThemeToggle'

const DEMO_ACCOUNTS = [
  { label: 'Admin',       email: 'admin@demo.com', password: 'demo123'  },
  { label: 'Sales Staff', email: 'staff@demo.com', password: 'staff123' },
]

const STATS = [
  { label: 'Orders',   value: '1,200+' },
  { label: 'Products', value: '500+'   },
  { label: 'Uptime',   value: '99.9%'  },
]

export default function LoginPage() {
  const { login }   = useAuth()
  const navigate    = useNavigate()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPwd,  setShowPwd]  = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  function fill(acc) {
    setEmail(acc.email)
    setPassword(acc.password)
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 480))
    const result = login(email, password)
    setLoading(false)
    if (!result.ok) { setError(result.error); return }
    navigate('/', { replace: true })
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-app dark:bg-app-dark">

      {/* ── Brand panel (desktop only) ── */}
      <aside className="hidden lg:flex relative bg-wood text-white p-10 flex-col justify-between overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-brand/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-blue-300/10 blur-3xl pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-brand flex items-center justify-center shadow-lg text-xl font-bold">
            ⚡
          </span>
          <div>
            <div className="font-extrabold text-lg">Dashboard Demo</div>
            <div className="text-[10px] uppercase tracking-widest text-blue-200/80">Order Management</div>
          </div>
        </div>

        {/* Headline */}
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold leading-tight mb-3">
            Manage your store<br />smarter, faster.
          </h1>
          <p className="text-[13px] text-blue-100/80 max-w-md leading-relaxed">
            Centralized dashboard for orders, products, revenue analytics, and inventory.
            Designed for clarity and daily operational efficiency.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
            {STATS.map(s => (
              <div
                key={s.label}
                className="rounded-xl p-3"
                style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.1)' }}
              >
                <div className="text-[10px] uppercase tracking-wider text-blue-200/80">{s.label}</div>
                <div className="text-xl font-extrabold mt-1">{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-[10px] uppercase tracking-wider text-blue-200/60">
          © 2025 Dashboard Demo. Portfolio project.
        </div>
      </aside>

      {/* ── Form panel ── */}
      <main className="flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between p-5">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center text-white font-bold text-base">
              ⚡
            </span>
            <span className="font-extrabold text-gray-900 dark:text-slate-100">Dashboard Demo</span>
          </div>
          <div className="hidden lg:block" />
          <ThemeToggle />
        </div>

        {/* Centered form */}
        <div className="flex-1 grid place-items-center px-5 pb-10">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-slate-100">Welcome back 👋</h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Sign in to your account to continue.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Email */}
              <div>
                <label className="field-label" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  className="field"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  autoFocus
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div>
                <label className="field-label" htmlFor="password">Password</label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPwd ? 'text' : 'password'}
                    className="field pr-10"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 transition-colors"
                    tabIndex={-1}
                    aria-label={showPwd ? 'Hide password' : 'Show password'}
                  >
                    {showPwd ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="text-xs text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="btn-primary w-full justify-center"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 rounded-xl border border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/60 p-4">
              <div className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-slate-500 mb-3">
                Demo accounts — click to fill
              </div>
              <div className="space-y-1.5">
                {DEMO_ACCOUNTS.map(acc => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => fill(acc)}
                    className="w-full flex items-center justify-between text-xs py-1.5 px-2 rounded-lg hover:bg-white dark:hover:bg-slate-700/40 transition-colors text-left"
                  >
                    <span className="font-semibold text-gray-700 dark:text-slate-300">{acc.label}</span>
                    <span className="text-gray-400 dark:text-slate-500 font-mono text-[10px]">
                      {acc.email} / {acc.password}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
