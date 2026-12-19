import type { ReactNode } from 'react'
import type { SerializedUser, UserRole } from './auth.interface'
import type { BadgeVariant } from './ui.interface'

export type AvatarSize = 'sm' | 'md' | 'lg'

export interface AvatarProps {
  name: string
  size?: AvatarSize
  className?: string
}

export interface NavItem {
  id: string
  label: string
  to: string
  allowedRoles?: UserRole[]
}

export interface NavbarProps {
  user: SerializedUser | null
  onSignOut: () => void
  navItems?: NavItem[]
  className?: string
}

export interface DashboardLayoutProps {
  children: ReactNode
  className?: string
}

export interface DashboardHeaderProps {
  user: SerializedUser
}

export interface AuthenticatedSessionCardProps {
  user: SerializedUser
}

export interface OverviewCardItem {
  title: string
  value: string
  badgeText: string
  badgeVariant: BadgeVariant
}

export interface RoleOverviewGridProps {
  user: SerializedUser
}

export type ModuleCardId = 'users' | 'jobs' | 'audit-logs'

export interface DashboardModuleCardItem {
  id: ModuleCardId
  title: string
  subtitle: string
  to: string
  allowedRoles: UserRole[]
}

export interface ModuleCardsGridProps {
  user: SerializedUser
}

export interface ModulePageHeaderProps {
  title: string
  subtitle: string
  badgeText: string
  badgeVariant?: BadgeVariant
}
