import { Link } from 'react-router-dom'
import { ArrowLeftIcon } from '../../features/dashboard/components/DashboardIcons'
import { ROUTES } from '../../utils/constants'
import type { ModulePageHeaderProps } from '../../utils/interfaces'
import { Badge } from '../ui'

export function ModulePageHeader({
  title,
  subtitle,
  badgeText,
  badgeVariant = 'neutral',
}: ModulePageHeaderProps) {
  return (
    <div className="space-y-4">
      <div>
        <Link
          to={ROUTES.DASHBOARD}
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <ArrowLeftIcon size={15} />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <Badge variant={badgeVariant}>{badgeText}</Badge>
          </div>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
      </div>
    </div>
  )
}
