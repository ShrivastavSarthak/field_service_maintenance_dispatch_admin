import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  Alert,
  Badge,
  Button,
  FormField,
  Modal,
  Select,
} from '../../../components/ui'
import { JOB_STATUS_BADGE_VARIANT } from '../../../utils/constants'
import type {
  AssignJobFormValues,
  AssignTechnicianModalProps,
} from '../../../utils/interfaces'
import { useAssignJobMutation } from '../hooks/useJobMutations'
import { assignJobSchema } from '../schemas/jobSchemas'

export function AssignTechnicianModal({
  job,
  isOpen,
  technicians,
  isTechniciansLoading,
  onClose,
  onSuccess,
}: AssignTechnicianModalProps) {
  const {
    mutate,
    isPending,
    errorInfo,
    reset: resetMutation,
  } = useAssignJobMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AssignJobFormValues>({
    resolver: zodResolver(assignJobSchema),
    defaultValues: {
      technicianId: job?.technicianId?._id ?? '',
    },
  })

  useEffect(() => {
    if (!job || !isOpen) return
    reset({
      technicianId: job.technicianId?._id ?? '',
    })
    resetMutation()
  }, [job, isOpen, reset, resetMutation])

  const onSubmit = (values: AssignJobFormValues) => {
    if (!job) return

    mutate(
      {
        jobId: job._id,
        payload: { technicianId: values.technicianId.trim() },
      },
      {
        onSuccess: (updatedJob) => {
          onSuccess(updatedJob)
          onClose()
        },
      },
    )
  }

  return (
    <Modal
      isOpen={isOpen && Boolean(job)}
      onClose={() => {
        if (!isPending) onClose()
      }}
      title="Assign Technician"
      description="Select an active field technician for this work order."
    >
      {job && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {job.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {job.customerName} — {job.customerAddress}
                </p>
              </div>
              <Badge variant={JOB_STATUS_BADGE_VARIANT[job.status]}>
                {job.status}
              </Badge>
            </div>
          </div>

          {errorInfo && (
            <Alert
              variant="error"
              title={
                errorInfo.status === 403
                  ? '403 Forbidden'
                  : 'Failed to assign technician'
              }
            >
              {errorInfo.message}
            </Alert>
          )}

          <FormField
            htmlFor="assign-job-technician"
            label="Technician"
            required
            error={errors.technicianId?.message}
          >
            <Select
              id="assign-job-technician"
              hasError={Boolean(errors.technicianId)}
              disabled={isPending || isTechniciansLoading}
              {...register('technicianId')}
            >
              <option value="">
                {isTechniciansLoading
                  ? 'Loading technicians...'
                  : 'Select a technician'}
              </option>
              {technicians.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.name} ({tech.email})
                </option>
              ))}
            </Select>
          </FormField>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <Button variant="outline" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isPending}
              loadingText="Assigning..."
              disabled={isTechniciansLoading}
            >
              Assign Technician
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
