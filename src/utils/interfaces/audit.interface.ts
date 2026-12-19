import type { UserRole } from './auth.interface'

export type AuditAction =
  | 'USER_ROLE_CHANGED'
  | 'USER_STATUS_CHANGED'
  | 'JOB_CREATED'
  | 'JOB_ASSIGNED'
  | 'JOB_STATUS_UPDATED'
  | 'LOGIN_FAILED'

export type AuditTargetType = 'User' | 'Job' | 'Auth'

export interface AuditActorRef {
  _id: string
  name: string
  email: string
  role: UserRole
}

export interface AuditLog {
  _id: string
  actorId: AuditActorRef | null
  actorEmail: string
  actorRole: UserRole | string
  action: AuditAction
  targetType: AuditTargetType
  targetId: string
  details: unknown
  timestamp: string
}

export interface AuditLogsFilterParams {
  action: AuditAction | ''
  limit: number
}

export interface AuditLogsFiltersProps {
  filters: AuditLogsFilterParams
  searchTerm: string
  totalCount: number
  isFetching: boolean
  onFiltersChange: (next: AuditLogsFilterParams) => void
  onSearchChange: (value: string) => void
  onRefresh: () => void
  onReset: () => void
}

export interface AuditLogsTableProps {
  logs: AuditLog[]
  isLoading: boolean
  onInspectLog: (log: AuditLog) => void
}

export interface AuditLogDetailModalProps {
  log: AuditLog | null
  isOpen: boolean
  onClose: () => void
}
