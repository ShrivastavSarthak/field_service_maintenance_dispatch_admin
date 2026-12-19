import { useMutation, useQueryClient } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { JOBS_QUERY_KEYS } from '../../../utils/constants'
import type {
  AssignJobVariables,
  CreateJobPayload,
  Job,
  NormalizedApiError,
  UpdateJobStatusVariables,
} from '../../../utils/interfaces'
import {
  assignJobTechnician,
  createJob,
  updateJobStatus,
} from '../api/jobsApi'

export function useCreateJobMutation() {
  const queryClient = useQueryClient()

  const mutation = useMutation<Job, unknown, CreateJobPayload>({
    mutationFn: createJob,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEYS.ALL })
    },
  })

  const errorInfo: NormalizedApiError | null = mutation.error
    ? extractApiError(mutation.error)
    : null

  return {
    ...mutation,
    errorInfo,
  }
}

export function useAssignJobMutation() {
  const queryClient = useQueryClient()

  const mutation = useMutation<Job, unknown, AssignJobVariables>({
    mutationFn: assignJobTechnician,
    onSuccess: (updatedJob) => {
      void queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEYS.ALL })
      queryClient.setQueryData(JOBS_QUERY_KEYS.DETAIL(updatedJob._id), updatedJob)
    },
  })

  const errorInfo: NormalizedApiError | null = mutation.error
    ? extractApiError(mutation.error)
    : null

  return {
    ...mutation,
    errorInfo,
  }
}

export function useUpdateJobStatusMutation() {
  const queryClient = useQueryClient()

  const mutation = useMutation<Job, unknown, UpdateJobStatusVariables>({
    mutationFn: updateJobStatus,
    onSuccess: (updatedJob) => {
      void queryClient.invalidateQueries({ queryKey: JOBS_QUERY_KEYS.ALL })
      queryClient.setQueryData(JOBS_QUERY_KEYS.DETAIL(updatedJob._id), updatedJob)
    },
  })

  const errorInfo: NormalizedApiError | null = mutation.error
    ? extractApiError(mutation.error)
    : null

  return {
    ...mutation,
    errorInfo,
  }
}
