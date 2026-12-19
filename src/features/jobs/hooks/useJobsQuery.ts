import { useQuery } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { JOBS_QUERY_KEYS } from '../../../utils/constants'
import type {
  Job,
  JobsFilterParams,
  NormalizedApiError,
} from '../../../utils/interfaces'
import { fetchJobs } from '../api/jobsApi'

export function useJobsQuery(filters: JobsFilterParams) {
  const query = useQuery<Job[]>({
    queryKey: JOBS_QUERY_KEYS.LIST(filters),
    queryFn: () => fetchJobs(filters),
  })

  const errorInfo: NormalizedApiError | null = query.error
    ? extractApiError(query.error)
    : null

  return {
    ...query,
    errorInfo,
  }
}
