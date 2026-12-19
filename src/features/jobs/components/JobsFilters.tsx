import { Button, Input, Select, Spinner } from '../../../components/ui'
import { cn } from '../../../lib/cn'
import { JOB_STATUS_OPTIONS } from '../../../utils/constants'
import type { JobStatus, JobsFiltersProps } from '../../../utils/interfaces'

export function JobsFilters({
  filters,
  searchTerm,
  totalCount,
  isFetching,
  showTechnicianFilter,
  technicians,
  onFiltersChange,
  onSearchChange,
  onReset,
}: JobsFiltersProps) {
  const hasActiveFilters =
    Boolean(filters.status) ||
    Boolean(filters.technicianId) ||
    Boolean(searchTerm.trim())

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div
        className={cn(
          'grid flex-1 grid-cols-1 gap-3',
          showTechnicianFilter ? 'sm:grid-cols-3' : 'sm:grid-cols-2',
        )}
      >
        <Input
          type="search"
          aria-label="Search jobs by title, customer, or address"
          placeholder="Search title, customer, or address..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <Select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(event) =>
            onFiltersChange({
              ...filters,
              status: event.target.value as JobStatus | '',
            })
          }
        >
          <option value="">All statuses</option>
          {JOB_STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        {showTechnicianFilter && (
          <Select
            aria-label="Filter by technician"
            value={filters.technicianId}
            onChange={(event) =>
              onFiltersChange({
                ...filters,
                technicianId: event.target.value,
              })
            }
          >
            <option value="">All technicians</option>
            {technicians.map((tech) => (
              <option key={tech.id} value={tech.id}>
                {tech.name} ({tech.email})
              </option>
            ))}
          </Select>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 lg:justify-end">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
          {isFetching && <Spinner size="sm" className="text-indigo-600" />}
          <span>
            {totalCount} {totalCount === 1 ? 'job' : 'jobs'}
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
