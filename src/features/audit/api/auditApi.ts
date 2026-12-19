import { apiClient } from '../../../lib/axios'
import { AUDIT_ENDPOINTS } from '../../../utils/constants'
import type { AuditLog, AuditLogsFilterParams } from '../../../utils/interfaces'

export async function fetchAuditLogs(
  filters: AuditLogsFilterParams,
): Promise<AuditLog[]> {
  const clampedLimit = Math.min(200, Math.max(1, Math.round(filters.limit)))
  const params: Record<string, string | number> = {
    limit: clampedLimit,
  }

  if (filters.action) {
    params.action = filters.action
  }

  const { data } = await apiClient.get<AuditLog[]>(AUDIT_ENDPOINTS.LIST, {
    params,
  })
  return data
}
