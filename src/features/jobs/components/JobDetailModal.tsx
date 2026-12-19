import { Link } from 'react-router-dom'
import { Alert, Button, Modal, Spinner } from '../../../components/ui'
import { ROUTES } from '../../../utils/constants'
import type { JobDetailModalProps } from '../../../utils/interfaces'
import { useJobDetailQuery } from '../hooks/useJobDetailQuery'
import { JobDetailContent } from './JobDetailContent'

export function JobDetailModal({
  jobId,
  isOpen,
  canManageJobs,
  onClose,
  onAssignJob,
  onUpdateStatus,
}: JobDetailModalProps) {
  const {
    data: job,
    isLoading,
    isError,
    errorInfo,
    refetch,
  } = useJobDetailQuery(isOpen ? jobId : null)

  return (
    <Modal
      isOpen={isOpen && Boolean(jobId)}
      onClose={onClose}
      title="Job Details"
      description="Live work order record from GET /jobs/:id."
      maxWidthClass="max-w-2xl"
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-slate-500">
          <Spinner size="lg" className="text-indigo-600" label="Loading job" />
          <p className="text-sm font-medium">Loading job details...</p>
        </div>
      ) : isError ? (
        <Alert
          variant="error"
          title={
            errorInfo?.status === 403
              ? '403 Forbidden'
              : 'Unable to load job details'
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{errorInfo?.message}</span>
            {errorInfo?.status !== 403 && (
              <Button variant="outline" size="sm" onClick={() => void refetch()}>
                Retry
              </Button>
            )}
          </div>
        </Alert>
      ) : job ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Link
              to={`${ROUTES.JOBS}/${job._id}`}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Open standalone page
            </Link>
          </div>
          <JobDetailContent
            job={job}
            canManageJobs={canManageJobs}
            onAssignJob={onAssignJob}
            onUpdateStatus={onUpdateStatus}
          />
        </div>
      ) : null}
    </Modal>
  )
}
