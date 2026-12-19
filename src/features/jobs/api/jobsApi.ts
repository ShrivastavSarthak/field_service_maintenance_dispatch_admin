import { apiClient } from '../../../lib/axios'
import { JOBS_ENDPOINTS } from '../../../utils/constants'
import type {
  AssignJobPayload,
  AssignJobVariables,
  CreateJobPayload,
  Job,
  JobsFilterParams,
  UpdateJobStatusPayload,
  UpdateJobStatusVariables,
} from '../../../utils/interfaces'

export async function fetchJobs(filters: JobsFilterParams): Promise<Job[]> {
  const params: Record<string, string> = {}

  if (filters.status) {
    params.status = filters.status
  }

  if (filters.technicianId.trim()) {
    params.technicianId = filters.technicianId.trim()
  }

  const { data } = await apiClient.get<Job[]>(JOBS_ENDPOINTS.LIST, { params })
  return data
}

export async function fetchJobById(jobId: string): Promise<Job> {
  const { data } = await apiClient.get<Job>(JOBS_ENDPOINTS.DETAIL(jobId))
  return data
}

export async function createJob(payload: CreateJobPayload): Promise<Job> {
  const body: CreateJobPayload = {
    title: payload.title.trim(),
    description: payload.description.trim(),
    customerName: payload.customerName.trim(),
    customerAddress: payload.customerAddress.trim(),
  }

  if (payload.priority) {
    body.priority = payload.priority
  }

  if (payload.technicianId?.trim()) {
    body.technicianId = payload.technicianId.trim()
  }

  const { data } = await apiClient.post<Job>(JOBS_ENDPOINTS.CREATE, body)
  return data
}

export async function assignJobTechnician({
  jobId,
  payload,
}: AssignJobVariables): Promise<Job> {
  const body: AssignJobPayload = {
    technicianId: payload.technicianId.trim(),
  }

  const { data } = await apiClient.patch<Job>(
    JOBS_ENDPOINTS.ASSIGN(jobId),
    body,
  )
  return data
}

export async function updateJobStatus({
  jobId,
  payload,
}: UpdateJobStatusVariables): Promise<Job> {
  const body: UpdateJobStatusPayload = {
    status: payload.status,
  }

  const note = payload.completionNote?.trim()
  if (note) {
    body.completionNote = note
  }

  const { data } = await apiClient.patch<Job>(
    JOBS_ENDPOINTS.UPDATE_STATUS(jobId),
    body,
  )
  return data
}
