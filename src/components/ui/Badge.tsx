import { cn } from '../../lib/cn'
import { BADGE_VARIANT_CLASSES } from '../../utils/constants'
import type { BadgeProps } from '../../utils/interfaces'

export function Badge({
  variant = 'neutral',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        BADGE_VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
