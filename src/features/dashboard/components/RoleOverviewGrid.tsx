import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/ui'
import { ROLE_BADGE_VARIANT, ROLE_LABELS } from '../../../utils/constants'
import type {
  OverviewCardItem,
  RoleOverviewGridProps,
} from '../../../utils/interfaces'

export function RoleOverviewGrid({ user }: RoleOverviewGridProps) {
  const items: OverviewCardItem[] = [
    {
      title: 'Role Access',
      value: ROLE_LABELS[user.role],
      badgeText: user.role,
      badgeVariant: ROLE_BADGE_VARIANT[user.role],
    },
    {
      title: 'Permissions',
      value: `${user.permissions.length} Granted`,
      badgeText: user.isActive ? 'Active' : 'Disabled',
      badgeVariant: user.isActive ? 'success' : 'danger',
    },
  ]

  return (
    <section
      aria-label="Workspace overview"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {items.map((item) => (
        <Card key={item.title}>
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between gap-2">
              <CardDescription className="mt-0 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {item.title}
              </CardDescription>
              <Badge variant={item.badgeVariant}>{item.badgeText}</Badge>
            </div>
            <CardTitle className="mt-2 truncate text-lg">{item.value}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </section>
  )
}
