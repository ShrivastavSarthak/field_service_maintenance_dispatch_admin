import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { useMemo } from 'react'
import { Badge, Button, EmptyState, Spinner } from '../../../components/ui'
import { formatDateTime } from '../../../lib/formatDate'
import {
  JOB_PRIORITY_BADGE_VARIANT,
  JOB_STATUS_BADGE_VARIANT,
} from '../../../utils/constants'
import type { Job, JobsTableProps } from '../../../utils/interfaces'

const jobsTableFeatures = tableFeatures({})
const columnHelper = createColumnHelper<typeof jobsTableFeatures, Job>()
const EMPTY_JOBS: Job[] = []

export function JobsTable({
  jobs,
  canManageJobs,
  isLoading,
  onViewJob,
  onAssignJob,
  onUpdateStatus,
}: JobsTableProps) {
  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('title', {
          header: 'Job',
          cell: ({ row }) => {
            const job = row.original
            return (
              <div className="max-w-xs">
                <button
                  type="button"
                  onClick={() => onViewJob(job)}
                  className="text-left font-semibold text-slate-900 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:underline cursor-pointer"
                >
                  {job.title}
                </button>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {job.description}
                </p>
              </div>
            )
          },
        }),
        columnHelper.accessor('customerName', {
          header: 'Customer',
          cell: ({ row }) => {
            const job = row.original
            return (
              <div className="max-w-[220px]">
                <p className="truncate font-medium text-slate-900">
                  {job.customerName}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {job.customerAddress}
                </p>
              </div>
            )
          },
        }),
        columnHelper.accessor('priority', {
          header: 'Priority',
          cell: ({ row }) => {
            const priority = row.original.priority
            return (
              <Badge
                variant={JOB_PRIORITY_BADGE_VARIANT[priority]}
                className="capitalize"
              >
                {priority}
              </Badge>
            )
          },
        }),
        columnHelper.accessor('status', {
          header: 'Status',
          cell: ({ row }) => {
            const status = row.original.status
            return (
              <Badge variant={JOB_STATUS_BADGE_VARIANT[status]}>{status}</Badge>
            )
          },
        }),
        columnHelper.accessor('technicianId', {
          header: 'Technician',
          cell: ({ row }) => {
            const tech = row.original.technicianId
            if (!tech) {
              return <Badge variant="neutral">Unassigned</Badge>
            }
            return (
              <div className="min-w-[140px]">
                <p className="truncate text-sm font-medium text-slate-900">
                  {tech.name}
                </p>
                <p className="truncate text-xs text-slate-500">{tech.email}</p>
              </div>
            )
          },
        }),
        columnHelper.accessor('createdAt', {
          header: 'Created',
          cell: ({ row }) => (
            <span className="whitespace-nowrap text-xs text-slate-500">
              {formatDateTime(row.original.createdAt)}
            </span>
          ),
        }),
        columnHelper.display({
          id: 'actions',
          header: () => <span className="block text-right">Actions</span>,
          cell: ({ row }) => {
            const job = row.original
            return (
              <div className="flex justify-end gap-1.5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewJob(job)}
                >
                  View
                </Button>
                {canManageJobs && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onAssignJob(job)}
                  >
                    Assign
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onUpdateStatus(job)}
                >
                  Status
                </Button>
              </div>
            )
          },
        }),
      ]),
    [canManageJobs, onAssignJob, onUpdateStatus, onViewJob],
  )

  const table = useTable({
    features: jobsTableFeatures,
    columns,
    data: jobs.length > 0 ? jobs : EMPTY_JOBS,
  })

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-14 text-slate-500">
        <Spinner size="lg" className="text-indigo-600" label="Loading jobs" />
        <p className="text-sm font-medium">Loading jobs...</p>
      </div>
    )
  }

  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No jobs found"
        description="No maintenance dispatch jobs match the selected filters."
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
