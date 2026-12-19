import { useQuery } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { USERS_QUERY_KEYS } from '../../../utils/constants'
import type {
  NormalizedApiError,
  SerializedUser,
  UsersFilterParams,
} from '../../../utils/interfaces'
import { fetchUsers } from '../api/usersApi'

export function useUsersQuery(filters: UsersFilterParams, enabled = true) {
  const query = useQuery<SerializedUser[]>({
    queryKey: USERS_QUERY_KEYS.LIST(filters),
    queryFn: () => fetchUsers(filters),
    enabled,
  })

  const errorInfo: NormalizedApiError | null = query.error
    ? extractApiError(query.error)
    : null

  return {
    ...query,
    errorInfo,
  }
}
