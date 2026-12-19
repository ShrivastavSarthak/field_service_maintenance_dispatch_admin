import { Link, NavLink } from 'react-router-dom'
import { DispatchLogoIcon } from '../../features/auth/components/AuthIcons'
import { cn } from '../../lib/cn'
import {
  APP_BRAND,
  DASHBOARD_NAV_ITEMS,
  ROLE_BADGE_VARIANT,
  ROUTES,
} from '../../utils/constants'
import type { NavbarProps } from '../../utils/interfaces'
import { Avatar, Badge, Button } from '../ui'

export function Navbar({
  user,
  onSignOut,
  navItems = DASHBOARD_NAV_ITEMS,
  className,
}: NavbarProps) {
  const visibleNavItems = navItems.filter(
    (item) => !item.allowedRoles || (user && item.allowedRoles.includes(user.role)),
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs',
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            to={ROUTES.DASHBOARD}
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <DispatchLogoIcon size={18} />
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight text-slate-900">
                {APP_BRAND.NAME}
              </p>
              <p className="hidden text-xs text-slate-500 sm:block">
                {APP_BRAND.SUBTITLE}
              </p>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {visibleNavItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <div
              aria-label="Authenticated session"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5"
            >
              <div className="hidden items-center gap-1.5 border-r border-slate-200 pr-2.5 lg:flex">
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-2 w-2 rounded-full',
                    user.isActive ? 'bg-emerald-500' : 'bg-rose-500',
                  )}
                />
                <span className="text-xs font-medium text-slate-600">
                  {user.isActive ? 'Session Active' : 'Inactive'}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Avatar name={user.name} size="sm" />
                <div className="hidden min-w-0 text-left sm:block">
                  <p className="truncate text-xs font-semibold text-slate-900">
                    {user.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {user.email}
                  </p>
                </div>
                <Badge variant={ROLE_BADGE_VARIANT[user.role]}>
                  {user.role}
                </Badge>
              </div>
            </div>
          )}

          <Button variant="outline" size="sm" onClick={onSignOut}>
            Sign out
          </Button>
        </div>
      </div>
    </header>
  )
}
