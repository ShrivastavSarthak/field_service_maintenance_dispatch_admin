import { useMutation, useQueryClient } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { USERS_QUERY_KEYS } from '../../../utils/constants'
import type {
  NormalizedApiError,
  SerializedUser,
  UpdateUserRoleVariables,
} from '../../../utils/interfaces'
import { updateUserRole } from '../api/usersApi'

export function useUpdateUserRoleMutation() {
  const queryClient = useQueryClient()

  const mutation = useMutation<
    SerializedUser,
    unknown,
    UpdateUserRoleVariables
  >({
    mutationFn: updateUserRole,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEYS.ALL })
    },
  })

  const errorInfo: NormalizedApiError | null = mutation.error
    ? extractApiError(mutation.error)
    : null

  return {
    ...mutation,
    errorInfo,
  }
}
