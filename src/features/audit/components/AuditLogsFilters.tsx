import { Button, Input, Select, Spinner } from '../../../components/ui'
import {
  AUDIT_ACTION_OPTIONS,
  AUDIT_LIMIT_OPTIONS,
  DEFAULT_AUDIT_LIMIT,
} from '../../../utils/constants'
import type { AuditAction, AuditLogsFiltersProps } from '../../../utils/interfaces'

export function AuditLogsFilters({
  filters,
  searchTerm,
  totalCount,
  isFetching,
  onFiltersChange,
  onSearchChange,
  onRefresh,
  onReset,
}: AuditLogsFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.action) ||
    filters.limit !== DEFAULT_AUDIT_LIMIT ||
    Boolean(searchTerm.trim())

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          type="search"
          aria-label="Search audit logs by actor, target, or details"
          placeholder="Search actor, target ID, or details..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <Select
          aria-label="Filter by audit action"
          value={filters.action}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              action: event.target.value as AuditAction | '',
            })
          }
        >
          <option value="">All actions</option>
          {AUDIT_ACTION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        <Select
          aria-label="Result limit"
          value={String(filters.limit)}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              limit: Number(event.target.value),
            })
          }
        >
          {AUDIT_LIMIT_OPTIONS.map((limitValue) => (
            <option key={limitValue} value={String(limitValue)}>
              Last {limitValue} events
            </option>
          ))}
        </Select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
          {isFetching && <Spinner size="sm" className="text-indigo-600" />}
          <span>
            {totalCount} {totalCount === 1 ? 'event' : 'events'}
          </span>
        </span>

        <Button
          variant="outline"
          size="sm"
          disabled={isFetching}
          onClick={onRefresh}
        >
          Refresh
        </Button>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Reset
          </Button>
        )}
      </div>
    </div>
  )
}
