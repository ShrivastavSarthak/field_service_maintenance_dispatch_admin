import { Navigate } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Spinner,
} from '../components/ui'
import { LoginForm } from '../features/auth'
import { DispatchLogoIcon } from '../features/auth/components/AuthIcons'
import { useAppSelector } from '../store/hooks'
import { APP_BRAND, ROUTES } from '../utils/constants'

export function LoginPage() {
  const { isAuthenticated, isBootstrapping } = useAppSelector(
    (state) => state.auth,
  )

  if (isBootstrapping) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600">
        <Spinner size="lg" className="text-indigo-600" label="Checking session" />
        <p className="text-sm font-medium">Checking existing session...</p>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100/80 px-4 py-12 sm:px-6">
      <div className="w-full max-w-md">
        <Card className="w-full shadow-md">
          <CardHeader className="text-center">
            <div className="mb-4 flex flex-col items-center gap-2">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
                <DispatchLogoIcon size={22} />
              </span>
              <div className="text-center">
                <p className="text-base font-bold tracking-tight text-slate-900">
                  {APP_BRAND.NAME}
                </p>
                <p className="text-xs text-slate-500">{APP_BRAND.SUBTITLE}</p>
              </div>
            </div>

            <CardTitle>Sign in to your account</CardTitle>
            <CardDescription>
              Enter your work credentials to access the maintenance dispatch
              panel.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
