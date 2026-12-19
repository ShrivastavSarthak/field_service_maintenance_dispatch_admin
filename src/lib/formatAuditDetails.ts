export function formatAuditDetailsSummary(details: unknown): string {
  if (details === null || details === undefined) {
    return '—'
  }

  if (typeof details === 'string') {
    return details.trim() || '—'
  }

  if (typeof details === 'object' && !Array.isArray(details)) {
    const entries = Object.entries(details as Record<string, unknown>)
    if (entries.length === 0) return '—'

    return entries
      .map(([key, value]) => {
        if (value === null || value === undefined) return `${key}: —`
        if (typeof value === 'object') {
          return `${key}: ${JSON.stringify(value)}`
        }
        return `${key}: ${String(value)}`
      })
      .join(' · ')
  }

  return JSON.stringify(details)
}

export function formatAuditDetailsPretty(details: unknown): string {
  if (details === null || details === undefined) {
    return 'No additional details recorded.'
  }

  if (typeof details === 'string') {
    return details
  }

  return JSON.stringify(details, null, 2)
}
