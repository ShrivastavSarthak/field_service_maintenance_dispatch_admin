import { apiClient } from '../../../lib/axios'
import { USERS_ENDPOINTS } from '../../../utils/constants'
import type {
  SerializedUser,
  UpdateUserRolePayload,
  UpdateUserRoleVariables,
  UsersFilterParams,
} from '../../../utils/interfaces'

export async function fetchUsers(
  filters: UsersFilterParams,
): Promise<SerializedUser[]> {
  const params: Record<string, string> = {}

  if (filters.role) {
    params.role = filters.role
  }

  if (filters.isActive === 'true' || filters.isActive === 'false') {
    params.isActive = filters.isActive
  }

  const { data } = await apiClient.get<SerializedUser[]>(USERS_ENDPOINTS.LIST, {
    params,
  })
  return data
}

export async function updateUserRole({
  userId,
  payload,
}: UpdateUserRoleVariables): Promise<SerializedUser> {
  const body: UpdateUserRolePayload = {}

  if (payload.role !== undefined) {
    body.role = payload.role
  }

  if (payload.isActive !== undefined) {
    body.isActive = payload.isActive
  }

  const { data } = await apiClient.patch<SerializedUser>(
    USERS_ENDPOINTS.UPDATE_ROLE(userId),
    body,
  )
  return data
}
