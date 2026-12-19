import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  clearAuth,
  finishBootstrapping,
  setUser,
} from '../../../store/slices/authSlice'
import { AUTH_QUERY_KEYS } from '../../../utils/constants'
import { fetchCurrentUser } from '../api/authApi'

export function useAuthBootstrap(): void {
  const dispatch = useAppDispatch()
  const queryClient = useQueryClient()
  const token = useAppSelector((state) => state.auth.token)
  const user = useAppSelector((state) => state.auth.user)

  useEffect(() => {
    if (!token) {
      dispatch(finishBootstrapping())
      return
    }

    if (user) {
      dispatch(finishBootstrapping())
      return
    }

    let isCancelled = false

    fetchCurrentUser()
      .then((currentUser) => {
        if (!isCancelled) {
          dispatch(setUser(currentUser))
          queryClient.setQueryData(AUTH_QUERY_KEYS.ME, currentUser)
        }
      })
      .catch(() => {
        if (!isCancelled) {
          dispatch(clearAuth())
        }
      })

    return () => {
      isCancelled = true
    }
  }, [dispatch, queryClient, token, user])
}
