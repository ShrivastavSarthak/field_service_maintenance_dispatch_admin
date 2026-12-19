import { z } from 'zod'
import type { EditUserAccessFormValues } from '../../../utils/interfaces'

export const updateUserRoleSchema = z.object({
  role: z.enum(['admin', 'dispatcher', 'technician']),
  isActive: z.boolean(),
}) satisfies z.ZodType<EditUserAccessFormValues, EditUserAccessFormValues>
