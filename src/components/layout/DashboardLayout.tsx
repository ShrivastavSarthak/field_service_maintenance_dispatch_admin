import { useNavigate } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { queryClient } from '../../lib/queryClient'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { clearAuth } from '../../store/slices/authSlice'
import { DASHBOARD_NAV_ITEMS, ROUTES } from '../../utils/constants'
import type { DashboardLayoutProps } from '../../utils/interfaces'
import { Navbar } from './Navbar'

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector((state) => state.auth.user)

  const handleSignOut = () => {
    dispatch(clearAuth())
    queryClient.clear()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        user={user}
        onSignOut={handleSignOut}
        navItems={DASHBOARD_NAV_ITEMS}
      />
      <main className={cn('mx-auto max-w-6xl px-4 py-8 sm:px-6', className)}>
        {children}
      </main>
    </div>
  )
}
