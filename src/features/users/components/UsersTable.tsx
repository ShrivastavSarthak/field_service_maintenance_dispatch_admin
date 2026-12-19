import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { useMemo } from 'react'
import { Avatar, Badge, Button, EmptyState, Spinner } from '../../../components/ui'
import { ROLE_BADGE_VARIANT, ROLE_LABELS } from '../../../utils/constants'
import type { SerializedUser, UsersTableProps } from '../../../utils/interfaces'

const usersTableFeatures = tableFeatures({})
const columnHelper = createColumnHelper<
  typeof usersTableFeatures,
  SerializedUser
>()
const EMPTY_USERS: SerializedUser[] = []

export function UsersTable({
  users,
  currentUser,
  isLoading,
  onEditUser,
}: UsersTableProps) {
  const isAdmin = currentUser?.role === 'admin'

  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor('name', {
          header: 'User',
          cell: ({ row }) => {
            const user = row.original
            const isSelf = currentUser?.id === user.id

            return (
              <div className="flex items-center gap-3">
                <Avatar name={user.name} size="sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-semibold text-slate-900">
                      {user.name}
                    </span>
                    {isSelf && <Badge variant="neutral">You</Badge>}
                  </div>
                  <p className="truncate text-xs text-slate-500">{user.email}</p>
                </div>
              </div>
            )
          },
        }),
        columnHelper.accessor('role', {
          header: 'Role',
          cell: ({ row }) => {
            const role = row.original.role
            return (
              <Badge variant={ROLE_BADGE_VARIANT[role]}>
                {ROLE_LABELS[role]}
              </Badge>
            )
          },
        }),
        columnHelper.accessor('isActive', {
          header: 'Status',
          cell: ({ row }) => {
            const active = row.original.isActive
            return (
              <Badge variant={active ? 'success' : 'danger'}>
                {active ? 'Active' : 'Inactive'}
              </Badge>
            )
          },
        }),
        columnHelper.accessor('permissions', {
          header: 'Permissions',
          cell: ({ row }) => {
            const permissions = row.original.permissions
            const preview = permissions.slice(0, 2)
            const remaining = permissions.length - preview.length

            if (permissions.length === 0) {
              return <span className="text-xs text-slate-400">None</span>
            }

            return (
              <div
                className="flex flex-wrap items-center gap-1.5"
                title={permissions.join(', ')}
              >
                {preview.map((perm) => (
                  <Badge key={perm} variant="neutral">
                    {perm}
                  </Badge>
                ))}
                {remaining > 0 && (
                  <span className="text-xs font-medium text-slate-500">
                    +{remaining} more
                  </span>
                )}
              </div>
            )
          },
        }),
        columnHelper.display({
          id: 'actions',
          header: () => <span className="block text-right">Actions</span>,
          cell: ({ row }) => {
            const targetUser = row.original
            const isSelf = currentUser?.id === targetUser.id

            if (!isAdmin) {
              return (
                <div className="text-right">
                  <span className="text-xs text-slate-400">View only</span>
                </div>
              )
            }

            return (
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={isSelf}
                  title={
                    isSelf
                      ? 'You cannot modify your own role or active status'
                      : `Update role or status for ${targetUser.name}`
                  }
                  onClick={() => onEditUser(targetUser)}
                >
                  {isSelf ? 'Current user' : 'Edit access'}
                </Button>
              </div>
            )
          },
        }),
      ]),
    [currentUser?.id, isAdmin, onEditUser],
  )

  const table = useTable({
    features: usersTableFeatures,
    columns,
    data: users.length > 0 ? users : EMPTY_USERS,
  })

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-14 text-slate-500">
        <Spinner size="lg" className="text-indigo-600" label="Loading users" />
        <p className="text-sm font-medium">Loading users...</p>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <EmptyState
        title="No users found"
        description="No team members match the current role, status, or search filters."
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
