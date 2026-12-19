import { Badge, Button } from '../../../components/ui'
import { formatDateTime } from '../../../lib/formatDate'
import {
  JOB_PRIORITY_BADGE_VARIANT,
  JOB_STATUS_BADGE_VARIANT,
} from '../../../utils/constants'
import type { JobDetailContentProps } from '../../../utils/interfaces'

export function JobDetailContent({
  job,
  canManageJobs,
  onAssignJob,
  onUpdateStatus,
}: JobDetailContentProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
          <p className="mt-1 text-xs font-mono text-slate-500">ID: {job._id}</p>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant={JOB_PRIORITY_BADGE_VARIANT[job.priority]}
            className="capitalize"
          >
            {job.priority} priority
          </Badge>
          <Badge variant={JOB_STATUS_BADGE_VARIANT[job.status]}>
            {job.status}
          </Badge>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Description
        </p>
        <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-800">
          {job.description}
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 p-3.5">
          <dt className="text-xs font-medium text-slate-500">Customer</dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">
            {job.customerName}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500">
            {job.customerAddress}
          </dd>
        </div>

        <div className="rounded-lg border border-slate-200 p-3.5">
          <dt className="text-xs font-medium text-slate-500">
            Assigned Technician
          </dt>
          {job.technicianId ? (
            <>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {job.technicianId.name}
              </dd>
              <dd className="mt-0.5 text-xs text-slate-500">
                {job.technicianId.email}
              </dd>
            </>
          ) : (
            <dd className="mt-1 text-sm text-slate-500">Unassigned</dd>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 p-3.5">
          <dt className="text-xs font-medium text-slate-500">Created By</dt>
          <dd className="mt-1 text-sm font-semibold text-slate-900">
            {job.createdBy.name}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500">
            {job.createdBy.email} ({job.createdBy.role})
          </dd>
        </div>

        <div className="rounded-lg border border-slate-200 p-3.5">
          <dt className="text-xs font-medium text-slate-500">Timestamps</dt>
          <dd className="mt-1 text-xs text-slate-700">
            Created: {formatDateTime(job.createdAt)}
          </dd>
          <dd className="mt-0.5 text-xs text-slate-500">
            Updated: {formatDateTime(job.updatedAt)}
          </dd>
        </div>
      </dl>

      {job.completionNote && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Completion Note
          </p>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-emerald-950">
            {job.completionNote}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
        {canManageJobs && (
          <Button variant="outline" onClick={() => onAssignJob(job)}>
            {job.technicianId ? 'Reassign Technician' : 'Assign Technician'}
          </Button>
        )}
        <Button variant="primary" onClick={() => onUpdateStatus(job)}>
          Update Status
        </Button>
      </div>
    </div>
  )
}
