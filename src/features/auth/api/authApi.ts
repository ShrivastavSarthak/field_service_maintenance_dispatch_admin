import { apiClient } from '../../../lib/axios'
import { AUTH_ENDPOINTS } from '../../../utils/constants'
import type {
  LoginCredentials,
  LoginResponse,
  SerializedUser,
} from '../../../utils/interfaces'

export async function loginUser(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const payload: LoginCredentials = {
    email: credentials.email.trim(),
    password: credentials.password,
  }
  const { data } = await apiClient.post<LoginResponse>(
    AUTH_ENDPOINTS.LOGIN,
    payload,
  )
  return data
}

export async function fetchCurrentUser(): Promise<SerializedUser> {
  const { data } = await apiClient.get<SerializedUser>(AUTH_ENDPOINTS.ME)
  return data
}
