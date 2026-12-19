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
  Textarea,
} from '../../../components/ui'
import {
  JOB_STATUS_BADGE_VARIANT,
  JOB_STATUS_OPTIONS,
} from '../../../utils/constants'
import type {
  UpdateJobStatusFormValues,
  UpdateJobStatusModalProps,
  UpdateJobStatusPayload,
} from '../../../utils/interfaces'
import { useUpdateJobStatusMutation } from '../hooks/useJobMutations'
import { updateJobStatusSchema } from '../schemas/jobSchemas'

export function UpdateJobStatusModal({
  job,
  isOpen,
  onClose,
  onSuccess,
}: UpdateJobStatusModalProps) {
  const {
    mutate,
    isPending,
    errorInfo,
    reset: resetMutation,
  } = useUpdateJobStatusMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateJobStatusFormValues>({
    resolver: zodResolver(updateJobStatusSchema),
    defaultValues: {
      status: job?.status ?? 'Pending',
      completionNote: job?.completionNote ?? '',
    },
  })

  useEffect(() => {
    if (!job || !isOpen) return
    reset({
      status: job.status,
      completionNote: job.completionNote ?? '',
    })
    resetMutation()
  }, [job, isOpen, reset, resetMutation])

  const onSubmit = (values: UpdateJobStatusFormValues) => {
    if (!job) return

    const payload: UpdateJobStatusPayload = {
      status: values.status,
    }

    const note = values.completionNote.trim()
    if (note) {
      payload.completionNote = note
    }

    mutate(
      { jobId: job._id, payload },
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
      title="Update Job Status"
      description="Change workflow progress or record a completion note."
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
                  {job.customerName}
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
                  : 'Failed to update job status'
              }
            >
              {errorInfo.message}
            </Alert>
          )}

          <FormField
            htmlFor="update-job-status"
            label="Status"
            required
            error={errors.status?.message}
          >
            <Select
              id="update-job-status"
              hasError={Boolean(errors.status)}
              disabled={isPending}
              {...register('status')}
            >
              {JOB_STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FormField>

          <FormField
            htmlFor="update-job-note"
            label="Completion Note"
            hint="Optional — summarize work completed or status context."
            error={errors.completionNote?.message}
          >
            <Textarea
              id="update-job-note"
              rows={3}
              placeholder="Replaced faulty relay and verified system pressure..."
              hasError={Boolean(errors.completionNote)}
              disabled={isPending}
              {...register('completionNote')}
            />
          </FormField>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <Button variant="outline" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isPending}
              loadingText="Updating..."
            >
              Update Status
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
