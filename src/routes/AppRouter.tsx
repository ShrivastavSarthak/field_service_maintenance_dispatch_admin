import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute, useAuthBootstrap } from '../features/auth'
import { AuditLogsPage } from '../pages/AuditLogsPage'
import { DashboardPage } from '../pages/DashboardPage'
import { ForbiddenPage } from '../pages/ForbiddenPage'
import { JobDetailPage } from '../pages/JobDetailPage'
import { JobsPage } from '../pages/JobsPage'
import { LoginPage } from '../pages/LoginPage'
import { UsersPage } from '../pages/UsersPage'
import { MODULE_ALLOWED_ROLES, ROUTES } from '../utils/constants'

export function AppRouter() {
  useAuthBootstrap()

  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.USERS}
        element={
          <ProtectedRoute allowedRoles={MODULE_ALLOWED_ROLES.USERS}>
            <UsersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.JOBS}
        element={
          <ProtectedRoute allowedRoles={MODULE_ALLOWED_ROLES.JOBS}>
            <JobsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.JOB_DETAIL}
        element={
          <ProtectedRoute allowedRoles={MODULE_ALLOWED_ROLES.JOBS}>
            <JobDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.AUDIT_LOGS}
        element={
          <ProtectedRoute allowedRoles={MODULE_ALLOWED_ROLES.AUDIT_LOGS}>
            <AuditLogsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.HOME}
        element={<Navigate to={ROUTES.DASHBOARD} replace />}
      />
      <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    </Routes>
  )
}
