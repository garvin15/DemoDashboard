import './components/charts/registerChart.js'
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { ThemeProvider } from './store/ThemeContext'
import { OrdersProvider } from './store/OrdersContext'
import { AuthProvider, useAuth } from './store/AuthContext'
import { ToastContainer } from './components/ui/Toast'
import AppShell from './components/layout/AppShell'
import DashboardPage from './pages/DashboardPage'
import OrdersPage from './pages/OrdersPage'
import LoginPage from './pages/LoginPage'

function ProtectedRoute() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Outlet />
}

function LoginRoute() {
  const { user } = useAuth()
  if (user) return <Navigate to="/" replace />
  return <LoginPage />
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <OrdersProvider>
          <HashRouter>
            <Routes>
              <Route path="login" element={<LoginRoute />} />
              <Route element={<ProtectedRoute />}>
                <Route element={<AppShell />}>
                  <Route index element={<DashboardPage />} />
                  <Route path="orders" element={<OrdersPage />} />
                </Route>
              </Route>
            </Routes>
          </HashRouter>
          <ToastContainer />
        </OrdersProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}
