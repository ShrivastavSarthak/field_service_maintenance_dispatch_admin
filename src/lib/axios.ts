import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import {
  API_BASE_URL,
  API_TIMEOUT_MS,
  AUTH_ENDPOINTS,
  ROUTES,
} from '../utils/constants'
import type {
  ApiErrorPayload,
  NormalizedApiError,
} from '../utils/interfaces'
import { clearStoredToken, getStoredToken } from './authStorage'

type UnauthorizedHandler = () => void

let onUnauthorizedHandler: UnauthorizedHandler | null = null

export function registerUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorizedHandler = handler
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: API_TIMEOUT_MS,
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getStoredToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error: unknown) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    const status = error.response?.status ?? null
    const requestUrl = error.config?.url ?? ''
    const isLoginRequest = requestUrl.includes(AUTH_ENDPOINTS.LOGIN)

    if (status === 401 && !isLoginRequest) {
      clearStoredToken()
      onUnauthorizedHandler?.()
      if (window.location.pathname !== ROUTES.LOGIN) {
        window.location.assign(ROUTES.LOGIN)
      }
    }

    return Promise.reject(error)
  },
)

export function extractApiError(error: unknown): NormalizedApiError {
  if (axios.isAxiosError<ApiErrorPayload>(error)) {
    const status = error.response?.status ?? null
    const rawMessage = error.response?.data?.message

    if (Array.isArray(rawMessage) && rawMessage.length > 0) {
      return { status, message: rawMessage.join(', ') }
    }
    if (typeof rawMessage === 'string' && rawMessage.trim().length > 0) {
      return { status, message: rawMessage }
    }
    if (error.code === 'ERR_NETWORK') {
      return {
        status,
        message: `Unable to reach the server at ${API_BASE_URL}. Please ensure the backend is running.`,
      }
    }
    if (error.message) {
      return { status, message: error.message }
    }
  }

  if (error instanceof Error) {
    return { status: null, message: error.message }
  }

  return {
    status: null,
    message: 'An unexpected error occurred. Please try again.',
  }
}
