import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../components/ui'
import { cn } from '../../../lib/cn'
import { DASHBOARD_MODULE_CARDS } from '../../../utils/constants'
import type {
  ModuleCardId,
  ModuleCardsGridProps,
} from '../../../utils/interfaces'
import {
  AuditLogsIcon,
  ChevronRightIcon,
  JobsIcon,
  UsersIcon,
} from './DashboardIcons'

const MODULE_ICONS: Record<ModuleCardId, ReactNode> = {
  users: <UsersIcon />,
  jobs: <JobsIcon />,
  'audit-logs': <AuditLogsIcon />,
}

const GRID_COLUMNS_BY_COUNT: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
}

export function ModuleCardsGrid({ user }: ModuleCardsGridProps) {
  const visibleCards = DASHBOARD_MODULE_CARDS.filter((card) =>
    card.allowedRoles.includes(user.role),
  )

  if (visibleCards.length === 0) {
    return null
  }

  return (
    <section aria-label="Operations modules" className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
        Available Modules
      </h2>

      <div
        className={cn(
          'grid gap-4',
          GRID_COLUMNS_BY_COUNT[visibleCards.length] ??
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {visibleCards.map((card) => (
          <Link
            key={card.id}
            to={card.to}
            className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            <Card className="flex h-full flex-col justify-between transition-all duration-150 group-hover:border-indigo-300 group-hover:shadow-md">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                    {MODULE_ICONS[card.id]}
                  </span>
                </div>

                <CardTitle className="mt-4 text-lg group-hover:text-indigo-700">
                  {card.title}
                </CardTitle>
                <CardDescription>{card.subtitle}</CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-transform group-hover:translate-x-0.5">
                  Open {card.title}
                  <ChevronRightIcon size={14} />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
