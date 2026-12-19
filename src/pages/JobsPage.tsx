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
  AssignTechnicianModal,
  CreateJobModal,
  JobDetailModal,
  JobsFilters,
  JobsTable,
  UpdateJobStatusModal,
  useJobsQuery,
} from '../features/jobs'
import { useUsersQuery } from '../features/users'
import { useAppSelector } from '../store/hooks'
import type { Job, JobsFilterParams } from '../utils/interfaces'

const INITIAL_FILTERS: JobsFilterParams = {
  status: '',
  technicianId: '',
}

export function JobsPage() {
  const currentUser = useAppSelector((state) => state.auth.user)
  const canManageJobs =
    currentUser?.role === 'admin' || currentUser?.role === 'dispatcher'

  const [filters, setFilters] = useState<JobsFilterParams>(INITIAL_FILTERS)
  const [searchTerm, setSearchTerm] = useState('')
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [detailJobId, setDetailJobId] = useState<string | null>(null)
  const [assignJob, setAssignJob] = useState<Job | null>(null)
  const [statusJob, setStatusJob] = useState<Job | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const {
    data: jobs,
    isLoading,
    isFetching,
    isError,
    errorInfo,
    refetch,
  } = useJobsQuery(filters)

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

  const filteredJobs = useMemo(() => {
    const list = jobs ?? []
    const query = searchTerm.trim().toLowerCase()
    if (!query) return list
    return list.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        job.customerName.toLowerCase().includes(query) ||
        job.customerAddress.toLowerCase().includes(query) ||
        (job.technicianId?.name.toLowerCase().includes(query) ?? false),
    )
  }, [jobs, searchTerm])

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS)
    setSearchTerm('')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <ModulePageHeader
            title="Jobs"
            subtitle="Create, assign, and update field maintenance work orders."
            badgeText="All Roles"
            badgeVariant="success"
          />

          {canManageJobs && (
            <Button
              variant="primary"
              onClick={() => {
                setSuccessMessage(null)
                setIsCreateOpen(true)
              }}
            >
              Create Job
            </Button>
          )}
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

        {isError && errorInfo?.status === 403 ? (
          <Alert variant="error" title="403 Forbidden">
            {errorInfo.message ||
              'You do not have permission to view maintenance jobs.'}
          </Alert>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Maintenance Work Orders</CardTitle>
              <CardDescription>
                {canManageJobs
                  ? 'Dispatch jobs, assign field technicians, and monitor completion progress.'
                  : 'View your assigned jobs and update work progress or completion notes.'}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <JobsFilters
                filters={filters}
                searchTerm={searchTerm}
                totalCount={filteredJobs.length}
                isFetching={isFetching && !isLoading}
                showTechnicianFilter={canManageJobs}
                technicians={technicians}
                onFiltersChange={setFilters}
                onSearchChange={setSearchTerm}
                onReset={handleResetFilters}
              />

              {isError ? (
                <Alert variant="error" title="Unable to load jobs">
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
                <JobsTable
                  jobs={filteredJobs}
                  canManageJobs={canManageJobs}
                  isLoading={isLoading}
                  onViewJob={(job) => setDetailJobId(job._id)}
                  onAssignJob={(job) => {
                    setSuccessMessage(null)
                    setAssignJob(job)
                  }}
                  onUpdateStatus={(job) => {
                    setSuccessMessage(null)
                    setStatusJob(job)
                  }}
                />
              )}
            </CardContent>
          </Card>
        )}

        {canManageJobs && (
          <CreateJobModal
            isOpen={isCreateOpen}
            technicians={technicians}
            isTechniciansLoading={isTechniciansLoading}
            onClose={() => setIsCreateOpen(false)}
            onSuccess={(createdJob) => {
              setSuccessMessage(`Created job "${createdJob.title}".`)
            }}
          />
        )}

        <JobDetailModal
          jobId={detailJobId}
          isOpen={Boolean(detailJobId)}
          canManageJobs={canManageJobs}
          onClose={() => setDetailJobId(null)}
          onAssignJob={(job) => {
            setDetailJobId(null)
            setSuccessMessage(null)
            setAssignJob(job)
          }}
          onUpdateStatus={(job) => {
            setDetailJobId(null)
            setSuccessMessage(null)
            setStatusJob(job)
          }}
        />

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
