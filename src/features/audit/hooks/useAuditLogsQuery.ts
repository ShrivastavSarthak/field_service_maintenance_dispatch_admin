import { useQuery } from '@tanstack/react-query'
import { extractApiError } from '../../../lib/axios'
import { AUDIT_QUERY_KEYS } from '../../../utils/constants'
import type {
  AuditLog,
  AuditLogsFilterParams,
  NormalizedApiError,
} from '../../../utils/interfaces'
import { fetchAuditLogs } from '../api/auditApi'

export function useAuditLogsQuery(filters: AuditLogsFilterParams) {
  const query = useQuery<AuditLog[]>({
    queryKey: AUDIT_QUERY_KEYS.LIST(filters),
    queryFn: () => fetchAuditLogs(filters),
  })

  const errorInfo: NormalizedApiError | null = query.error
    ? extractApiError(query.error)
    : null

  return {
    ...query,
    errorInfo,
  }
}
