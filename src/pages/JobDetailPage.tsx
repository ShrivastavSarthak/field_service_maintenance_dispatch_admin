import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DashboardLayout } from '../components/layout'
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Spinner,
} from '../components/ui'
import { ArrowLeftIcon } from '../features/dashboard/components/DashboardIcons'
import {
  AssignTechnicianModal,
  JobDetailContent,
  UpdateJobStatusModal,
  useJobDetailQuery,
} from '../features/jobs'
import { useUsersQuery } from '../features/users'
import { useAppSelector } from '../store/hooks'
import { ROUTES } from '../utils/constants'
import type { Job } from '../utils/interfaces'

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>()
  const currentUser = useAppSelector((state) => state.auth.user)
  const canManageJobs =
    currentUser?.role === 'admin' || currentUser?.role === 'dispatcher'

  const [assignJob, setAssignJob] = useState<Job | null>(null)
  const [statusJob, setStatusJob] = useState<Job | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const {
    data: job,
    isLoading,
    isError,
    errorInfo,
    refetch,
  } = useJobDetailQuery(id ?? null)

  const { data: techniciansData, isLoading: isTechniciansLoading } =
    useUsersQuery({ role: 'technician', isActive: 'true' }, canManageJobs)

  const technicians = useMemo(
    () =>
      (techniciansData ?? []).map((tech) => ({
        id: tech.id,
        name: tech.name,
        email: tech.email,
      })),
    [techniciansData],
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <Link
            to={ROUTES.JOBS}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <ArrowLeftIcon size={15} />
            <span>Back to Jobs</span>
          </Link>
        </div>

        {successMessage && (
          <Alert variant="success" title="Work order updated">
            <div className="flex items-center justify-between gap-4">
              <span>{successMessage}</span>
              <button
                type="button"
                onClick={() => setSuccessMessage(null)}
                className="text-xs font-semibold underline hover:no-underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </Alert>
        )}

        {isLoading ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-14 text-slate-500">
              <Spinner size="lg" className="text-indigo-600" label="Loading job" />
              <p className="text-sm font-medium">Loading job details...</p>
            </CardContent>
          </Card>
        ) : isError && errorInfo?.status === 403 ? (
          <Alert variant="error" title="403 Forbidden">
            {errorInfo.message ||
              'You do not have permission to view this maintenance job.'}
          </Alert>
        ) : isError ? (
          <Alert variant="error" title="Unable to load job">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span>{errorInfo?.message}</span>
              <Button variant="outline" size="sm" onClick={() => void refetch()}>
                Retry
              </Button>
            </div>
          </Alert>
        ) : job ? (
          <Card>
            <CardHeader>
              <CardTitle>Work Order Details</CardTitle>
            </CardHeader>
            <CardContent>
              <JobDetailContent
                job={job}
                canManageJobs={canManageJobs}
                onAssignJob={(target) => {
                  setSuccessMessage(null)
                  setAssignJob(target)
                }}
                onUpdateStatus={(target) => {
                  setSuccessMessage(null)
                  setStatusJob(target)
                }}
              />
            </CardContent>
          </Card>
        ) : null}

        {canManageJobs && (
          <AssignTechnicianModal
            job={assignJob}
            isOpen={Boolean(assignJob)}
            technicians={technicians}
            isTechniciansLoading={isTechniciansLoading}
            onClose={() => setAssignJob(null)}
            onSuccess={(updatedJob) => {
              setSuccessMessage(
                `Assigned "${updatedJob.title}" to ${updatedJob.technicianId?.name ?? 'technician'}.`,
              )
            }}
          />
        )}

        <UpdateJobStatusModal
          job={statusJob}
          isOpen={Boolean(statusJob)}
          onClose={() => setStatusJob(null)}
          onSuccess={(updatedJob) => {
            setSuccessMessage(
              `Updated "${updatedJob.title}" status to ${updatedJob.status}.`,
            )
          }}
        />
      </div>
    </DashboardLayout>
  )
}
