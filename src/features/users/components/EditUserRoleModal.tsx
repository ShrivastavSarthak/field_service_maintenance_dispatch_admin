import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  Alert,
  Avatar,
  Badge,
  Button,
  FormField,
  Modal,
  Select,
} from '../../../components/ui'
import {
  ROLE_BADGE_VARIANT,
  ROLE_LABELS,
  USER_ROLE_OPTIONS,
} from '../../../utils/constants'
import type {
  EditUserAccessFormValues,
  EditUserRoleModalProps,
  UpdateUserRolePayload,
} from '../../../utils/interfaces'
import { useUpdateUserRoleMutation } from '../hooks/useUpdateUserRoleMutation'
import { updateUserRoleSchema } from '../schemas/updateUserRoleSchema'

export function EditUserRoleModal({
  user,
  isOpen,
  onClose,
  onSuccess,
}: EditUserRoleModalProps) {
  const {
    mutate,
    isPending,
    errorInfo,
    reset: resetMutation,
  } = useUpdateUserRoleMutation()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<EditUserAccessFormValues>({
    resolver: zodResolver(updateUserRoleSchema),
    defaultValues: {
      role: user?.role ?? 'technician',
      isActive: user?.isActive ?? true,
    },
  })

  useEffect(() => {
    if (!user || !isOpen) return
    reset({
      role: user.role,
      isActive: user.isActive,
    })
    resetMutation()
  }, [user, isOpen, reset, resetMutation])

  const onSubmit = (values: EditUserAccessFormValues) => {
    if (!user) return

    const payload: UpdateUserRolePayload = {}
    if (values.role !== user.role) {
      payload.role = values.role
    }
    if (values.isActive !== user.isActive) {
      payload.isActive = values.isActive
    }

    if (Object.keys(payload).length === 0) {
      onClose()
      return
    }

    mutate(
      { userId: user.id, payload },
      {
        onSuccess: (updatedUser) => {
          onSuccess(updatedUser)
          onClose()
        },
      },
    )
  }

  return (
    <Modal
      isOpen={isOpen && Boolean(user)}
      onClose={() => {
        if (!isPending) onClose()
      }}
      title="Edit User Access"
      description="Update this account's assigned role or active status."
    >
      {user && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={user.name} size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {user.name}
                </p>
                <p className="truncate text-xs text-slate-500">{user.email}</p>
              </div>
            </div>
            <Badge variant={ROLE_BADGE_VARIANT[user.role]}>
              {ROLE_LABELS[user.role]}
            </Badge>
          </div>

          {errorInfo && (
            <Alert
              variant="error"
              title={
                errorInfo.status === 403
                  ? '403 Forbidden'
                  : 'Failed to update user access'
              }
            >
              {errorInfo.message}
            </Alert>
          )}

          <FormField
            htmlFor="edit-user-role"
            label="Assigned Role"
            required
            error={errors.role?.message}
          >
            <Select
              id="edit-user-role"
              hasError={Boolean(errors.role)}
              disabled={isPending}
              {...register('role')}
            >
              {USER_ROLE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </FormField>

          <div className="rounded-xl border border-slate-200 px-4 py-3">
            <label
              htmlFor="edit-user-active"
              className="flex cursor-pointer items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Active Account
                </p>
                <p className="text-xs text-slate-500">
                  Inactive users cannot sign in or access dispatch APIs.
                </p>
              </div>
              <input
                id="edit-user-active"
                type="checkbox"
                disabled={isPending}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                {...register('isActive')}
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isPending}
              loadingText="Saving..."
              disabled={!isDirty}
            >
              Save Changes
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
