import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import {
  clearStoredToken,
  getStoredToken,
  setStoredToken,
} from '../../lib/authStorage'
import type {
  AuthState,
  LoginResponse,
  SerializedUser,
} from '../../utils/interfaces'

const initialToken = getStoredToken()

const initialState: AuthState = {
  token: initialToken,
  user: null,
  isAuthenticated: false,
  isBootstrapping: Boolean(initialToken),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<LoginResponse>) {
      state.token = action.payload.access_token
      state.user = action.payload.user
      state.isAuthenticated = true
      state.isBootstrapping = false
      setStoredToken(action.payload.access_token)
    },
    setUser(state, action: PayloadAction<SerializedUser>) {
      state.user = action.payload
      state.isAuthenticated = true
      state.isBootstrapping = false
    },
    finishBootstrapping(state) {
      state.isBootstrapping = false
    },
    clearAuth(state) {
      state.token = null
      state.user = null
      state.isAuthenticated = false
      state.isBootstrapping = false
      clearStoredToken()
    },
  },
})

export const { setCredentials, setUser, finishBootstrapping, clearAuth } =
  authSlice.actions

export default authSlice.reducer
