import { cn } from '../../lib/cn'
import { ALERT_VARIANT_CLASSES } from '../../utils/constants'
import type { AlertProps } from '../../utils/interfaces'

export function Alert({
  variant = 'info',
  title,
  children,
  className,
}: AlertProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-lg border px-3.5 py-3 text-sm',
        ALERT_VARIANT_CLASSES[variant],
        className,
      )}
    >
      {title && <p className="font-semibold">{title}</p>}
      <div className={cn(title && 'mt-0.5')}>{children}</div>
    </div>
  )
}
