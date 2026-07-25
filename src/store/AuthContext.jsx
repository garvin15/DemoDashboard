import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'electro.auth.v1'

const DEMO_USERS = [
  { email: 'admin@demo.com', password: 'demo123',  name: 'Admin', role: 'Store Manager' },
  { email: 'staff@demo.com', password: 'staff123', name: 'Staff', role: 'Sales Staff'   },
]

function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

const AuthContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':  return { user: action.user }
    case 'LOGOUT': return { user: null }
    default: return state
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({ user: loadAuth() }))

  useEffect(() => {
    try {
      if (state.user) localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }, [state.user])

  function login(email, password) {
    const match = DEMO_USERS.find(
      u => u.email === email.trim().toLowerCase() && u.password === password
    )
    if (!match) return { ok: false, error: 'Invalid email or password.' }
    dispatch({ type: 'LOGIN', user: { name: match.name, email: match.email, role: match.role } })
    return { ok: true }
  }

  function logout() {
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <AuthContext.Provider value={{ user: state.user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
