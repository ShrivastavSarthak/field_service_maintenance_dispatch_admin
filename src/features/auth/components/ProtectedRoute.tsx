import { Navigate, useLocation } from 'react-router-dom'
import { Spinner } from '../../../components/ui'
import { useAppSelector } from '../../../store/hooks'
import { ROUTES } from '../../../utils/constants'
import type { ProtectedRouteProps } from '../../../utils/interfaces'

export function ProtectedRoute({
  allowedRoles,
  children,
}: ProtectedRouteProps) {
  const location = useLocation()
  const { isAuthenticated, isBootstrapping, user } = useAppSelector(
    (state) => state.auth,
  )

  if (isBootstrapping) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600">
        <Spinner size="lg" className="text-indigo-600" label="Verifying session" />
        <p className="text-sm font-medium">Verifying your session...</p>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />
  }

  return <>{children}</>
}
