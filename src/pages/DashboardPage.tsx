import { DashboardLayout } from '../components/layout'
import {
  AuthenticatedSessionCard,
  DashboardHeader,
  ModuleCardsGrid,
  RoleOverviewGrid,
} from '../features/dashboard'
import { useAppSelector } from '../store/hooks'

export function DashboardPage() {
  const user = useAppSelector((state) => state.auth.user)

  return (
    <DashboardLayout>
      {user && (
        <div className="space-y-6">
          <DashboardHeader user={user} />
          <RoleOverviewGrid user={user} />
          <AuthenticatedSessionCard user={user} />
          <ModuleCardsGrid user={user} />
        </div>
      )}
    </DashboardLayout>
  )
}
