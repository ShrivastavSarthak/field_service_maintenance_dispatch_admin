import { cn } from '../../lib/cn'
import { SPINNER_SIZE_CLASSES } from '../../utils/constants'
import type { SpinnerProps } from '../../utils/interfaces'

export function Spinner({
  size = 'md',
  className,
  label = 'Loading',
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        'inline-block animate-spin rounded-full border-current border-t-transparent',
        SPINNER_SIZE_CLASSES[size],
        className,
      )}
    />
  )
}
