import { useNavigate } from 'react-router-dom'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui'
import { queryClient } from '../lib/queryClient'
import { useAppDispatch } from '../store/hooks'
import { clearAuth } from '../store/slices/authSlice'
import { ROUTES } from '../utils/constants'

export function ForbiddenPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const handleSignOut = () => {
    dispatch(clearAuth())
    queryClient.clear()
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mb-3 flex justify-center">
            <Badge variant="danger">403 Forbidden</Badge>
          </div>
          <CardTitle>Access Denied</CardTitle>
          <CardDescription>
            Your current role does not have permission to view this resource.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Button variant="primary" onClick={() => navigate(ROUTES.DASHBOARD)}>
            Go to Dashboard
          </Button>
          <Button variant="outline" onClick={handleSignOut}>
            Sign out
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}
