import type { SerializedUser, UserRole } from './auth.interface'

export type UserStatusFilter = '' | 'true' | 'false'

export interface UsersFilterParams {
  role: UserRole | ''
  isActive: UserStatusFilter
}

export interface UpdateUserRolePayload {
  role?: UserRole
  isActive?: boolean
}

export interface UpdateUserRoleVariables {
  userId: string
  payload: UpdateUserRolePayload
}

export interface EditUserAccessFormValues {
  role: UserRole
  isActive: boolean
}

export interface UsersFiltersProps {
  filters: UsersFilterParams
  searchTerm: string
  totalCount: number
  isFetching: boolean
  onFiltersChange: (next: UsersFilterParams) => void
  onSearchChange: (value: string) => void
  onReset: () => void
}

export interface UsersTableProps {
  users: SerializedUser[]
  currentUser: SerializedUser | null
  isLoading: boolean
  onEditUser: (user: SerializedUser) => void
}

export interface EditUserRoleModalProps {
  user: SerializedUser | null
  isOpen: boolean
  onClose: () => void
  onSuccess: (updatedUser: SerializedUser) => void
}
