import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import { extractApiError } from '../../../lib/axios'
import { useAppDispatch } from '../../../store/hooks'
import { setCredentials } from '../../../store/slices/authSlice'
import { AUTH_QUERY_KEYS, ROUTES } from '../../../utils/constants'
import type {
  LoginCredentials,
  LoginResponse,
  RedirectLocationState,
} from '../../../utils/interfaces'
import { loginUser } from '../api/authApi'

export function useLoginMutation() {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const location = useLocation()

  const mutation = useMutation<LoginResponse, unknown, LoginCredentials>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      dispatch(setCredentials(data))
      queryClient.setQueryData(AUTH_QUERY_KEYS.ME, data.user)

      const state = location.state as RedirectLocationState | null
      const fromPath = state?.from?.pathname
      const destination =
        fromPath && fromPath !== ROUTES.LOGIN && fromPath !== ROUTES.HOME
          ? fromPath
          : ROUTES.DASHBOARD

      navigate(destination, { replace: true })
    },
  })

  const errorMessage = mutation.error
    ? extractApiError(mutation.error).message
    : null

  return {
    ...mutation,
    errorMessage,
  }
}
