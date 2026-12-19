import type {
  AuditLogsFilterParams,
  JobsFilterParams,
  UsersFilterParams,
} from '../interfaces'

const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

if (!rawApiBaseUrl) {
  throw new Error(
    'Missing VITE_API_BASE_URL environment variable. Please define it in .env.',
  )
}

export const API_BASE_URL: string = rawApiBaseUrl.replace(/\/+$/, '')

export const API_TIMEOUT_MS = 15000

export const AUTH_TOKEN_STORAGE_KEY = 'fsmd_access_token'

export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  ME: '/auth/me',
} as const

export const USERS_ENDPOINTS = {
  LIST: '/users',
  UPDATE_ROLE: (id: string) => `/users/${id}/role`,
} as const

export const JOBS_ENDPOINTS = {
  LIST: '/jobs',
  DETAIL: (id: string) => `/jobs/${id}`,
  CREATE: '/jobs',
  ASSIGN: (id: string) => `/jobs/${id}/assign`,
  UPDATE_STATUS: (id: string) => `/jobs/${id}/status`,
} as const

export const AUDIT_ENDPOINTS = {
  LIST: '/audit-logs',
} as const

export const AUTH_QUERY_KEYS = {
  ME: ['auth', 'me'],
} as const

export const USERS_QUERY_KEYS = {
  ALL: ['users'] as const,
  LIST: (filters: UsersFilterParams) => ['users', 'list', filters] as const,
} as const

export const JOBS_QUERY_KEYS = {
  ALL: ['jobs'] as const,
  LIST: (filters: JobsFilterParams) => ['jobs', 'list', filters] as const,
  DETAIL: (id: string) => ['jobs', 'detail', id] as const,
} as const

export const AUDIT_QUERY_KEYS = {
  ALL: ['audit-logs'] as const,
  LIST: (filters: AuditLogsFilterParams) =>
    ['audit-logs', 'list', filters] as const,
} as const

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  JOBS: '/jobs',
  JOB_DETAIL: '/jobs/:id',
  AUDIT_LOGS: '/audit-logs',
  FORBIDDEN: '/forbidden',
} as const
