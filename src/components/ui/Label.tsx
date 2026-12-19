import { cn } from '../../lib/cn'
import type { LabelProps } from '../../utils/interfaces'

export function Label({
  required = false,
  className,
  children,
  ...rest
}: LabelProps) {
  return (
    <label
      className={cn('block text-sm font-medium text-slate-700', className)}
      {...rest}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ml-0.5 text-rose-500">
          *
        </span>
      )}
    </label>
  )
}
