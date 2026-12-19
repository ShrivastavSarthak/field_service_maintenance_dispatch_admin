import { useMemo, useState } from 'react'
import { DashboardLayout, ModulePageHeader } from '../components/layout'
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui'
import {
  AuditLogDetailModal,
  AuditLogsFilters,
  AuditLogsTable,
  useAuditLogsQuery,
} from '../features/audit'
import { formatAuditDetailsSummary } from '../lib/formatAuditDetails'
import { DEFAULT_AUDIT_LIMIT } from '../utils/constants'
import type { AuditLog, AuditLogsFilterParams } from '../utils/interfaces'

const INITIAL_FILTERS: AuditLogsFilterParams = {
  action: '',
  limit: DEFAULT_AUDIT_LIMIT,
}

export function AuditLogsPage() {
  const [filters, setFilters] = useState<AuditLogsFilterParams>(INITIAL_FILTERS)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null)

  const {
    data: logs,
    isLoading,
    isFetching,
    isError,
    errorInfo,
    refetch,
  } = useAuditLogsQuery(filters)

  const filteredLogs = useMemo(() => {
    const list = logs ?? []
    const query = searchTerm.trim().toLowerCase()
    if (!query) return list

    return list.filter((log) => {
      const actorName = log.actorId?.name.toLowerCase() ?? ''
      const detailsText = formatAuditDetailsSummary(log.details).toLowerCase()
      return (
        log.actorEmail.toLowerCase().includes(query) ||
        actorName.includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.targetType.toLowerCase().includes(query) ||
        log.targetId.toLowerCase().includes(query) ||
        detailsText.includes(query)
      )
    })
  }, [logs, searchTerm])

  const handleReset = () => {
    setFilters(INITIAL_FILTERS)
    setSearchTerm('')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ModulePageHeader
          title="Audit Logs"
          subtitle="Review role updates, job activity, and security events."
          badgeText="Admin Only"
          badgeVariant="primary"
        />

        {isError && errorInfo?.status === 403 ? (
          <Alert variant="error" title="403 Forbidden">
            {errorInfo.message ||
              'You do not have permission to view audit logs.'}
          </Alert>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Activity &amp; Security Trail</CardTitle>
              <CardDescription>
                Inspect administrative changes, job transitions, and failed
                login attempts.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <AuditLogsFilters
                filters={filters}
                searchTerm={searchTerm}
                totalCount={filteredLogs.length}
                isFetching={isFetching && !isLoading}
                onFiltersChange={setFilters}
                onSearchChange={setSearchTerm}
                onRefresh={() => void refetch()}
                onReset={handleReset}
              />

              {isError ? (
                <Alert variant="error" title="Unable to load audit logs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span>{errorInfo?.message}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void refetch()}
                    >
                      Retry
                    </Button>
                  </div>
                </Alert>
              ) : (
                <AuditLogsTable
                  logs={filteredLogs}
                  isLoading={isLoading}
                  onInspectLog={(log) => setSelectedLog(log)}
                />
              )}
            </CardContent>
          </Card>
        )}

        <AuditLogDetailModal
          log={selectedLog}
          isOpen={Boolean(selectedLog)}
          onClose={() => setSelectedLog(null)}
        />
      </div>
    </DashboardLayout>
  )
}
