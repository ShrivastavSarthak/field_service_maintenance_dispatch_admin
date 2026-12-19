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
  EditUserRoleModal,
  UsersFilters,
  UsersTable,
  useUsersQuery,
} from '../features/users'
import { useAppSelector } from '../store/hooks'
import type { SerializedUser, UsersFilterParams } from '../utils/interfaces'

const INITIAL_FILTERS: UsersFilterParams = {
  role: '',
  isActive: '',
}

export function UsersPage() {
  const currentUser = useAppSelector((state) => state.auth.user)
  const [filters, setFilters] = useState<UsersFilterParams>(INITIAL_FILTERS)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedUser, setSelectedUser] = useState<SerializedUser | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const {
    data: users,
    isLoading,
    isFetching,
    isError,
    errorInfo,
    refetch,
  } = useUsersQuery(filters)

  const filteredUsers = useMemo(() => {
    const list = users ?? []
    const query = searchTerm.trim().toLowerCase()
    if (!query) return list
    return list.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    )
  }, [users, searchTerm])

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS)
    setSearchTerm('')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <ModulePageHeader
          title="Users"
          subtitle="View team members and manage user roles and account status."
          badgeText="Admin & Dispatcher"
          badgeVariant="warning"
        />

        {successMessage && (
          <Alert variant="success" title="User updated">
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
              'You do not have permission to view the users directory.'}
          </Alert>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle>Team Directory</CardTitle>
                  <CardDescription>
                    {currentUser?.role === 'admin'
                      ? 'Filter users by role or status and update account access.'
                      : 'Browse and filter active or inactive team accounts.'}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              <UsersFilters
                filters={filters}
                searchTerm={searchTerm}
                totalCount={filteredUsers.length}
                isFetching={isFetching && !isLoading}
                onFiltersChange={setFilters}
                onSearchChange={setSearchTerm}
                onReset={handleResetFilters}
              />

              {isError ? (
                <Alert variant="error" title="Unable to load users">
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
                <UsersTable
                  users={filteredUsers}
                  currentUser={currentUser}
                  isLoading={isLoading}
                  onEditUser={(user) => {
                    setSuccessMessage(null)
                    setSelectedUser(user)
                  }}
                />
              )}
            </CardContent>
          </Card>
        )}

        <EditUserRoleModal
          user={selectedUser}
          isOpen={Boolean(selectedUser)}
          onClose={() => setSelectedUser(null)}
          onSuccess={(updatedUser) => {
            setSuccessMessage(
              `Updated ${updatedUser.name} (${updatedUser.role}, ${updatedUser.isActive ? 'Active' : 'Inactive'}).`,
            )
          }}
        />
      </div>
    </DashboardLayout>
  )
}
