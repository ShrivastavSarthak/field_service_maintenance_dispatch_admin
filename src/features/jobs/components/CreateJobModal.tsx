import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  Alert,
  Button,
  FormField,
  Input,
  Modal,
  Select,
  Textarea,
} from '../../../components/ui'
import { JOB_PRIORITY_OPTIONS } from '../../../utils/constants'
import type {
  CreateJobFormValues,
  CreateJobModalProps,
  CreateJobPayload,
} from '../../../utils/interfaces'
import { useCreateJobMutation } from '../hooks/useJobMutations'
import { createJobSchema } from '../schemas/jobSchemas'

const DEFAULT_VALUES: CreateJobFormValues = {
  title: '',
  description: '',
  customerName: '',
  customerAddress: '',
  priority: 'medium',
  technicianId: '',
}

export function CreateJobModal({
  isOpen,
  technicians,
  isTechniciansLoading,
  onClose,
  onSuccess,
}: CreateJobModalProps) {
  const {
    mutate,
    isPending,
    errorInfo,
    reset: resetMutation,
  } = useCreateJobMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateJobFormValues>({
    resolver: zodResolver(createJobSchema),
    defaultValues: DEFAULT_VALUES,
  })

  useEffect(() => {
    if (!isOpen) return
    reset(DEFAULT_VALUES)
    resetMutation()
  }, [isOpen, reset, resetMutation])

  const onSubmit = (values: CreateJobFormValues) => {
    const payload: CreateJobPayload = {
      title: values.title.trim(),
      description: values.description.trim(),
      customerName: values.customerName.trim(),
      customerAddress: values.customerAddress.trim(),
      priority: values.priority,
    }

    if (values.technicianId.trim()) {
      payload.technicianId = values.technicianId.trim()
    }

    mutate(payload, {
      onSuccess: (createdJob) => {
        onSuccess(createdJob)
        onClose()
      },
    })
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        if (!isPending) onClose()
      }}
      title="Create Maintenance Job"
      description="Dispatch a new field service work order."
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {errorInfo && (
          <Alert
            variant="error"
            title={
              errorInfo.status === 403
                ? '403 Forbidden'
                : 'Failed to create job'
            }
          >
            {errorInfo.message}
          </Alert>
        )}

        <FormField
          htmlFor="create-job-title"
          label="Job Title"
          required
          error={errors.title?.message}
        >
          <Input
            id="create-job-title"
            placeholder="HVAC compressor inspection"
            hasError={Boolean(errors.title)}
            disabled={isPending}
            {...register('title')}
          />
        </FormField>

        <FormField
          htmlFor="create-job-description"
          label="Description"
          required
          error={errors.description?.message}
        >
          <Textarea
            id="create-job-description"
            rows={3}
            placeholder="Describe the maintenance issue and scope of work..."
            hasError={Boolean(errors.description)}
            disabled={isPending}
            {...register('description')}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            htmlFor="create-job-customer-name"
            label="Customer Name"
            required
            error={errors.customerName?.message}
          >
            <Input
              id="create-job-customer-name"
              placeholder="Acme Facilities"
              hasError={Boolean(errors.customerName)}
              disabled={isPending}
              {...register('customerName')}
            />
          </FormField>

          <FormField
            htmlFor="create-job-priority"
            label="Priority"
            error={errors.priority?.message}
          >
            <Select
              id="create-job-priority"
              hasError={Boolean(errors.priority)}
              disabled={isPending}
              {...register('priority')}
            >
              {JOB_PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <FormField
          htmlFor="create-job-customer-address"
          label="Customer Address"
          required
          error={errors.customerAddress?.message}
        >
          <Input
            id="create-job-customer-address"
            placeholder="742 Industrial Pkwy, Suite 200"
            hasError={Boolean(errors.customerAddress)}
            disabled={isPending}
            {...register('customerAddress')}
          />
        </FormField>

        <FormField
          htmlFor="create-job-technician"
          label="Assign Technician"
          hint="Optional — leave unassigned to assign later."
          error={errors.technicianId?.message}
        >
          <Select
            id="create-job-technician"
            hasError={Boolean(errors.technicianId)}
            disabled={isPending || isTechniciansLoading}
            {...register('technicianId')}
          >
            <option value="">
              {isTechniciansLoading
                ? 'Loading technicians...'
                : 'Unassigned'}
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
            loadingText="Creating..."
          >
            Create Job
          </Button>
        </div>
      </form>
    </Modal>
  )
}
