import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { useMemo } from 'react'
import { Badge, Button, EmptyState, Spinner } from '../../../components/ui'
import { formatAuditDetailsSummary } from '../../../lib/formatAuditDetails'
import { formatDateTime } from '../../../lib/formatDate'
import {
  AUDIT_ACTION_BADGE_VARIANT,
  AUDIT_ACTION_LABELS,
  AUDIT_TARGET_BADGE_VARIANT,
  ROLE_BADGE_VARIANT,
} from '../../../utils/constants'
import type {
  AuditLog,
  AuditLogsTableProps,
  BadgeVariant,
  UserRole,
} from '../../../utils/interfaces'

const auditTableFeatures = tableFeatures({})
const columnHelper = createColumnHelper<typeof auditTableFeatures, AuditLog>()
const EMPTY_LOGS: AuditLog[] = []

function getRoleBadgeVariant(role: string): BadgeVariant {
  if (role === 'admin' || role === 'dispatcher' || role === 'technician') {
    return ROLE_BADGE_VARIANT[role as UserRole]
  }
  return 'neutral'
}

export function AuditLogsTable({
  logs,
  isLoading,
  onInspectLog,
}: AuditLogsTableProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('timestamp', {
          header: 'Timestamp',
          cell: ({ row }) => (
            <span className="whitespace-nowrap text-xs text-slate-600">
              {formatDateTime(row.original.timestamp)}
            </span>
          ),
        }),
        columnHelper.accessor('action', {
          header: 'Action',
          cell: ({ row }) => {
            const action = row.original.action
            return (
              <div className="space-y-1">
                <Badge variant={AUDIT_ACTION_BADGE_VARIANT[action]}>
                  {AUDIT_ACTION_LABELS[action] ?? action}
                </Badge>
                <p className="font-mono text-[11px] text-slate-400">{action}</p>
              </div>
            )
          },
        }),
        columnHelper.accessor('actorEmail', {
          header: 'Actor',
          cell: ({ row }) => {
            const log = row.original
            return (
              <div className="min-w-[160px]">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-slate-900">
                    {log.actorId?.name ?? 'Unauthenticated'}
                  </span>
                  {log.actorRole && (
                    <Badge variant={getRoleBadgeVariant(log.actorRole)}>
                      {log.actorRole}
                    </Badge>
                  )}
                </div>
                <p className="truncate text-xs text-slate-500">
                  {log.actorEmail || '—'}
                </p>
              </div>
            )
          },
        }),
        columnHelper.accessor('targetType', {
          header: 'Target',
          cell: ({ row }) => {
            const log = row.original
            return (
              <div className="space-y-1">
                <Badge variant={AUDIT_TARGET_BADGE_VARIANT[log.targetType]}>
                  {log.targetType}
                </Badge>
                <p
                  title={log.targetId}
                  className="max-w-[140px] truncate font-mono text-[11px] text-slate-500"
                >
                  {log.targetId || '—'}
                </p>
              </div>
            )
          },
        }),
        columnHelper.accessor('details', {
          header: 'Details',
          cell: ({ row }) => {
            const summary = formatAuditDetailsSummary(row.original.details)
            return (
              <p
                title={summary}
                className="max-w-xs truncate text-xs text-slate-600"
              >
                {summary}
              </p>
            )
          },
        }),
        columnHelper.display({
          id: 'actions',
          header: () => <span className="block text-right">Inspect</span>,
          cell: ({ row }) => (
            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onInspectLog(row.original)}
              >
                Details
              </Button>
            </div>
          ),
        }),
      ]),
    [onInspectLog],
  )

  const table = useTable({
    features: auditTableFeatures,
    columns,
    data: logs.length > 0 ? logs : EMPTY_LOGS,
  })

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-14 text-slate-500">
        <Spinner
          size="lg"
          className="text-indigo-600"
          label="Loading audit logs"
        />
        <p className="text-sm font-medium">Loading audit logs...</p>
      </div>
    )
  }

  if (logs.length === 0) {
    return (
      <EmptyState
        title="No audit events found"
        description="No audit trail records match the selected action or search filter."
      />
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50/90">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody className="divide-y divide-slate-200 bg-white">
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="transition-colors hover:bg-slate-50/70"
            >
              {row.getAllCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3.5 align-middle">
                  <table.FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
