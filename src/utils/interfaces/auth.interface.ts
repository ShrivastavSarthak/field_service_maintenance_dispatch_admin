export type UserRole = 'admin' | 'dispatcher' | 'technician'

export interface SerializedUser {
  id: string
  name: string
  email: string
  role: UserRole
  isActive: boolean
  permissions: string[]
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginFormValues {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  user: SerializedUser
}

export interface AuthState {
  token: string | null
  user: SerializedUser | null
  isAuthenticated: boolean
  isBootstrapping: boolean
}

export interface ApiErrorPayload {
  statusCode?: number
  message?: string | string[]
  error?: string
}

export interface NormalizedApiError {
  status: number | null
  message: string
}

export interface RedirectLocationState {
  from?: {
    pathname?: string
  }
}
