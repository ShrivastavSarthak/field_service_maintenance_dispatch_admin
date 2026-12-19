import type {
  AlertVariant,
  AuditAction,
  AuditTargetType,
  AvatarSize,
  BadgeVariant,
  ButtonSize,
  ButtonVariant,
  DashboardModuleCardItem,
  JobPriority,
  JobStatus,
  NavItem,
  SpinnerSize,
  UserRole,
  UserStatusFilter,
} from '../interfaces'
import { ROUTES } from './api.constants'

export const APP_BRAND = {
  NAME: 'DispatchOps',
  SUBTITLE: 'Field Service & Maintenance Dispatch',
} as const

export const SPINNER_SIZE_CLASSES: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4 border-2',
  md: 'h-5 w-5 border-2',
  lg: 'h-7 w-7 border-[2.5px]',
}

export const AVATAR_SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-11 w-11 text-base',
}

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-600 text-white shadow-xs hover:bg-indigo-700 focus-visible:ring-indigo-500 disabled:bg-indigo-400',
  secondary:
    'bg-slate-900 text-white shadow-xs hover:bg-slate-800 focus-visible:ring-slate-500 disabled:bg-slate-400',
  outline:
    'border border-slate-300 bg-white text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 focus-visible:ring-indigo-500',
  ghost:
    'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400',
  danger:
    'bg-rose-600 text-white shadow-xs hover:bg-rose-700 focus-visible:ring-rose-500 disabled:bg-rose-400',
}

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs rounded-md gap-1.5',
  md: 'h-10 px-4 text-sm rounded-lg gap-2',
  lg: 'h-11 px-5 text-sm rounded-lg gap-2',
}

export const ALERT_VARIANT_CLASSES: Record<AlertVariant, string> = {
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
}

export const BADGE_VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  primary: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-700 ring-amber-200',
  danger: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export const ROLE_BADGE_VARIANT: Record<UserRole, BadgeVariant> = {
  admin: 'primary',
  dispatcher: 'warning',
  technician: 'success',
}

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  dispatcher: 'Dispatcher',
  technician: 'Field Technician',
}

export const USER_ROLE_OPTIONS: Array<{ value: UserRole; label: string }> = [
  { value: 'admin', label: 'Administrator' },
  { value: 'dispatcher', label: 'Dispatcher' },
  { value: 'technician', label: 'Field Technician' },
]

export const USER_STATUS_FILTER_OPTIONS: Array<{
  value: UserStatusFilter
  label: string
}> = [
  { value: '', label: 'All statuses' },
  { value: 'true', label: 'Active' },
  { value: 'false', label: 'Inactive' },
]

export const JOB_STATUS_OPTIONS: Array<{ value: JobStatus; label: string }> = [
  { value: 'Pending', label: 'Pending' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' },
]

export const JOB_PRIORITY_OPTIONS: Array<{
  value: JobPriority
  label: string
}> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
]

export const JOB_STATUS_BADGE_VARIANT: Record<JobStatus, BadgeVariant> = {
  Pending: 'warning',
  'In Progress': 'primary',
  Completed: 'success',
}

export const JOB_PRIORITY_BADGE_VARIANT: Record<JobPriority, BadgeVariant> = {
  low: 'neutral',
  medium: 'warning',
  high: 'danger',
}

export const AUDIT_ACTION_OPTIONS: Array<{
  value: AuditAction
  label: string
}> = [
  { value: 'USER_ROLE_CHANGED', label: 'User Role Changed' },
  { value: 'USER_STATUS_CHANGED', label: 'User Status Changed' },
  { value: 'JOB_CREATED', label: 'Job Created' },
  { value: 'JOB_ASSIGNED', label: 'Job Assigned' },
  { value: 'JOB_STATUS_UPDATED', label: 'Job Status Updated' },
  { value: 'LOGIN_FAILED', label: 'Login Failed' },
]

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = {
  USER_ROLE_CHANGED: 'User Role Changed',
  USER_STATUS_CHANGED: 'User Status Changed',
  JOB_CREATED: 'Job Created',
  JOB_ASSIGNED: 'Job Assigned',
  JOB_STATUS_UPDATED: 'Job Status Updated',
  LOGIN_FAILED: 'Login Failed',
}

export const AUDIT_ACTION_BADGE_VARIANT: Record<AuditAction, BadgeVariant> = {
  USER_ROLE_CHANGED: 'warning',
  USER_STATUS_CHANGED: 'warning',
  JOB_CREATED: 'primary',
  JOB_ASSIGNED: 'primary',
  JOB_STATUS_UPDATED: 'success',
  LOGIN_FAILED: 'danger',
}

export const AUDIT_TARGET_BADGE_VARIANT: Record<AuditTargetType, BadgeVariant> =
  {
    User: 'warning',
    Job: 'primary',
    Auth: 'danger',
  }

export const AUDIT_LIMIT_OPTIONS: number[] = [25, 50, 100, 200]

export const DEFAULT_AUDIT_LIMIT = 50

export const MODULE_ALLOWED_ROLES: Record<
  'USERS' | 'JOBS' | 'AUDIT_LOGS',
  UserRole[]
> = {
  USERS: ['admin', 'dispatcher'],
  JOBS: ['admin', 'dispatcher', 'technician'],
  AUDIT_LOGS: ['admin'],
}

export const DASHBOARD_NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    to: ROUTES.DASHBOARD,
  },
  {
    id: 'users',
    label: 'Users',
    to: ROUTES.USERS,
    allowedRoles: MODULE_ALLOWED_ROLES.USERS,
  },
  {
    id: 'jobs',
    label: 'Jobs',
    to: ROUTES.JOBS,
    allowedRoles: MODULE_ALLOWED_ROLES.JOBS,
  },
  {
    id: 'audit-logs',
    label: 'Audit Logs',
    to: ROUTES.AUDIT_LOGS,
    allowedRoles: MODULE_ALLOWED_ROLES.AUDIT_LOGS,
  },
]

export const DASHBOARD_MODULE_CARDS: DashboardModuleCardItem[] = [
  {
    id: 'users',
    title: 'Users',
    subtitle: 'View team members and manage user roles and account status.',
    to: ROUTES.USERS,
    allowedRoles: MODULE_ALLOWED_ROLES.USERS,
  },
  {
    id: 'jobs',
    title: 'Jobs',
    subtitle: 'Create, assign, and update field maintenance work orders.',
    to: ROUTES.JOBS,
    allowedRoles: MODULE_ALLOWED_ROLES.JOBS,
  },
  {
    id: 'audit-logs',
    title: 'Audit Logs',
    subtitle: 'Review role updates, job activity, and security events.',
    to: ROUTES.AUDIT_LOGS,
    allowedRoles: MODULE_ALLOWED_ROLES.AUDIT_LOGS,
  },
]
