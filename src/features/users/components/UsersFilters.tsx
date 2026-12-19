import { Button, Input, Select, Spinner } from '../../../components/ui'
import {
  USER_ROLE_OPTIONS,
  USER_STATUS_FILTER_OPTIONS,
} from '../../../utils/constants'
import type {
  UserRole,
  UserStatusFilter,
  UsersFiltersProps,
} from '../../../utils/interfaces'

export function UsersFilters({
  filters,
  searchTerm,
  totalCount,
  isFetching,
  onFiltersChange,
  onSearchChange,
  onReset,
}: UsersFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.role) || Boolean(filters.isActive) || Boolean(searchTerm.trim())

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          type="search"
          aria-label="Search users by name or email"
          placeholder="Search name or email..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <Select
          aria-label="Filter by role"
          value={filters.role}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              role: event.target.value as UserRole | '',
            })
          }
        >
          <option value="">All roles</option>
          {USER_ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <Select
          aria-label="Filter by active status"
          value={filters.isActive}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              isActive: event.target.value as UserStatusFilter,
            })
          }
        >
          {USER_STATUS_FILTER_OPTIONS.map((option) => (
            <option key={option.value || 'all'} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex items-center justify-between gap-3 lg:justify-end">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
          {isFetching && <Spinner size="sm" className="text-indigo-600" />}
          <span>
            {totalCount} {totalCount === 1 ? 'user' : 'users'}
          </span>
        </span>

        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={onReset}>
            Reset filters
          </Button>
        )}
      </div>
    </div>
  )
}
