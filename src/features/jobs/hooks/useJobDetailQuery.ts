import { useQuery } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { JOBS_QUERY_KEYS } from '../../../utils/constants'
import type { Job, NormalizedApiError } from '../../../utils/interfaces'
import { fetchJobById } from '../api/jobsApi'

export function useJobDetailQuery(jobId: string | null) {
  const query = useQuery<Job>({
    queryKey: JOBS_QUERY_KEYS.DETAIL(jobId ?? ''),
    queryFn: () => fetchJobById(jobId!),
    enabled: Boolean(jobId),
  })

  const errorInfo: NormalizedApiError | null = query.error
    ? extractApiError(query.error)
    : null

  return {
    ...query,
    errorInfo,
  }
}
