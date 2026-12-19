import type { UserRole } from './auth.interface'

export type JobPriority = 'low' | 'medium' | 'high'
export type JobStatus = 'Pending' | 'In Progress' | 'Completed'

export interface JobUserRef {
  _id: string
  name: string
  email: string
  role: UserRole
}

export interface Job {
  _id: string
  title: string
  description: string
  customerName: string
  customerAddress: string
  priority: JobPriority
  status: JobStatus
  technicianId: JobUserRef | null
  createdBy: JobUserRef
  completionNote?: string | null
  createdAt: string
  updatedAt: string
}

export interface JobsFilterParams {
  status: JobStatus | ''
  technicianId: string
}

export interface CreateJobPayload {
  title: string
  description: string
  customerName: string
  customerAddress: string
  priority?: JobPriority
  technicianId?: string
}

export interface CreateJobFormValues {
  title: string
  description: string
  customerName: string
  customerAddress: string
  priority: JobPriority
  technicianId: string
}

export interface AssignJobPayload {
  technicianId: string
}

export interface AssignJobVariables {
  jobId: string
  payload: AssignJobPayload
}

export interface AssignJobFormValues {
  technicianId: string
}

export interface UpdateJobStatusPayload {
  status: JobStatus
  completionNote?: string
}

export interface UpdateJobStatusVariables {
  jobId: string
  payload: UpdateJobStatusPayload
}

export interface UpdateJobStatusFormValues {
  status: JobStatus
  completionNote: string
}

export interface JobsFiltersProps {
  filters: JobsFilterParams
  searchTerm: string
  totalCount: number
  isFetching: boolean
  showTechnicianFilter: boolean
  technicians: Array<{ id: string; name: string; email: string }>
  onFiltersChange: (next: JobsFilterParams) => void
  onSearchChange: (value: string) => void
  onReset: () => void
}

export interface JobsTableProps {
  jobs: Job[]
  canManageJobs: boolean
  isLoading: boolean
  onViewJob: (job: Job) => void
  onAssignJob: (job: Job) => void
  onUpdateStatus: (job: Job) => void
}

export interface CreateJobModalProps {
  isOpen: boolean
  technicians: Array<{ id: string; name: string; email: string }>
  isTechniciansLoading: boolean
  onClose: () => void
  onSuccess: (createdJob: Job) => void
}

export interface AssignTechnicianModalProps {
  job: Job | null
  isOpen: boolean
  technicians: Array<{ id: string; name: string; email: string }>
  isTechniciansLoading: boolean
  onClose: () => void
  onSuccess: (updatedJob: Job) => void
}

export interface UpdateJobStatusModalProps {
  job: Job | null
  isOpen: boolean
  onClose: () => void
  onSuccess: (updatedJob: Job) => void
}

export interface JobDetailModalProps {
  jobId: string | null
  isOpen: boolean
  canManageJobs: boolean
  onClose: () => void
  onAssignJob: (job: Job) => void
  onUpdateStatus: (job: Job) => void
}

export interface JobDetailContentProps {
  job: Job
  canManageJobs: boolean
  onAssignJob: (job: Job) => void
  onUpdateStatus: (job: Job) => void
}
