import { z } from 'zod'
import type { LoginFormValues } from '../../../utils/interfaces'

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
}) satisfies z.ZodType<LoginFormValues, LoginFormValues>
