import { configureStore } from '@reduxjs/toolkit'
import { registerUnauthorizedHandler } from '../lib/axios'
import authReducer, { clearAuth } from './slices/authSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
})

registerUnauthorizedHandler(() => {
  store.dispatch(clearAuth())
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
