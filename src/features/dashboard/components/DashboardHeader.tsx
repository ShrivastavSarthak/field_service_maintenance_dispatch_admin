import { Badge } from '../../../components/ui'
import { ROLE_BADGE_VARIANT, ROLE_LABELS } from '../../../utils/constants'
import type { DashboardHeaderProps } from '../../../utils/interfaces'

export function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <Badge variant={ROLE_BADGE_VARIANT[user.role]}>
            {ROLE_LABELS[user.role]}
          </Badge>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Welcome back,{' '}
          <span className="font-semibold text-slate-900">{user.name}</span>.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant={user.isActive ? 'success' : 'danger'}>
          {user.isActive ? 'Session Verified' : 'Account Inactive'}
        </Badge>
      </div>
    </section>
  )
}
