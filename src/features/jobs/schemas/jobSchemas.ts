import { z } from 'zod'
import type {
  AssignJobFormValues,
  CreateJobFormValues,
  UpdateJobStatusFormValues,
} from '../../../utils/interfaces'

export const createJobSchema = z.object({
  title: z.string().trim().min(1, 'Job title is required'),
  description: z.string().trim().min(1, 'Description is required'),
  customerName: z.string().trim().min(1, 'Customer name is required'),
  customerAddress: z.string().trim().min(1, 'Customer address is required'),
  priority: z.enum(['low', 'medium', 'high']),
  technicianId: z.string().trim(),
}) satisfies z.ZodType<CreateJobFormValues, CreateJobFormValues>

export const assignJobSchema = z.object({
  technicianId: z.string().trim().min(1, 'Please select a technician'),
}) satisfies z.ZodType<AssignJobFormValues, AssignJobFormValues>

export const updateJobStatusSchema = z.object({
  status: z.enum(['Pending', 'In Progress', 'Completed']),
  completionNote: z.string().trim(),
}) satisfies z.ZodType<UpdateJobStatusFormValues, UpdateJobStatusFormValues>
