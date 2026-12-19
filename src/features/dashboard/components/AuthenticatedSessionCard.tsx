import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/ui'
import { ROLE_BADGE_VARIANT } from '../../../utils/constants'
import type { AuthenticatedSessionCardProps } from '../../../utils/interfaces'

export function AuthenticatedSessionCard({
  user,
}: AuthenticatedSessionCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>Authenticated Session</CardTitle>
            <CardDescription>
              Current JWT user profile synchronized with the navbar session.
            </CardDescription>
          </div>
          <Badge variant={user.isActive ? 'success' : 'danger'}>
            {user.isActive ? 'Active Account' : 'Inactive'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Name</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {user.name}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Email</dt>
            <dd className="mt-1 truncate text-sm font-semibold text-slate-900">
              {user.email}
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">Role</dt>
            <dd className="mt-1">
              <Badge variant={ROLE_BADGE_VARIANT[user.role]}>{user.role}</Badge>
            </dd>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
            <dt className="text-xs font-medium text-slate-500">User ID</dt>
            <dd className="mt-1 truncate font-mono text-xs text-slate-700">
              {user.id}
            </dd>
          </div>
        </dl>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Granted Permissions ({user.permissions.length})
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {user.permissions.length > 0 ? (
              user.permissions.map((permission) => (
                <Badge key={permission} variant="neutral">
                  {permission}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                No explicit permissions returned.
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
