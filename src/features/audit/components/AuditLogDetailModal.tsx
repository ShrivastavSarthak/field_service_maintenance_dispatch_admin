import { Badge, Button, Modal } from '../../../components/ui'
import { formatAuditDetailsPretty } from '../../../lib/formatAuditDetails'
import { formatDateTime } from '../../../lib/formatDate'
import {
  AUDIT_ACTION_BADGE_VARIANT,
  AUDIT_ACTION_LABELS,
  AUDIT_TARGET_BADGE_VARIANT,
} from '../../../utils/constants'
import type { AuditLogDetailModalProps } from '../../../utils/interfaces'

export function AuditLogDetailModal({
  log,
  isOpen,
  onClose,
}: AuditLogDetailModalProps) {
  return (
    <Modal
      isOpen={isOpen && Boolean(log)}
      onClose={onClose}
      title="Audit Event Details"
      description="Complete event metadata from GET /audit-logs."
      maxWidthClass="max-w-2xl"
      footer={
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      {log && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={AUDIT_ACTION_BADGE_VARIANT[log.action]}>
                {AUDIT_ACTION_LABELS[log.action] ?? log.action}
              </Badge>
              <Badge variant={AUDIT_TARGET_BADGE_VARIANT[log.targetType]}>
                {log.targetType}
              </Badge>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {formatDateTime(log.timestamp)}
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-3.5">
              <dt className="text-xs font-medium text-slate-500">Actor</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {log.actorId?.name ?? 'Unauthenticated'}
              </dd>
              <dd className="mt-0.5 text-xs text-slate-500">
                {log.actorEmail || '—'}{' '}
                {log.actorRole ? `(${log.actorRole})` : ''}
              </dd>
            </div>

            <div className="rounded-lg border border-slate-200 p-3.5">
              <dt className="text-xs font-medium text-slate-500">
                Target Reference
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {log.targetType}
              </dd>
              <dd className="mt-0.5 truncate font-mono text-xs text-slate-500">
                {log.targetId || '—'}
              </dd>
            </div>

            <div className="rounded-lg border border-slate-200 p-3.5">
              <dt className="text-xs font-medium text-slate-500">Action Code</dt>
              <dd className="mt-1 font-mono text-xs text-slate-800">
                {log.action}
              </dd>
            </div>

            <div className="rounded-lg border border-slate-200 p-3.5">
              <dt className="text-xs font-medium text-slate-500">Event ID</dt>
              <dd className="mt-1 truncate font-mono text-xs text-slate-800">
                {log._id}
              </dd>
            </div>
          </dl>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Event Details
            </h3>
            <pre className="mt-2 max-h-64 overflow-auto rounded-xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              {formatAuditDetailsPretty(log.details)}
            </pre>
          </div>
        </div>
      )}
    </Modal>
  )
}
