import { cn } from '../../lib/cn'
import type { TextareaProps } from '../../utils/interfaces'

export function Textarea({
  ref,
  hasError = false,
  rows = 3,
  className,
  ...rest
}: TextareaProps) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={hasError || undefined}
      className={cn(
        'block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
        'transition-colors focus:outline-none focus:ring-2',
        'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
        hasError
          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
          : 'border-slate-300 hover:border-slate-400 focus:border-indigo-600 focus:ring-indigo-500/20',
        className,
      )}
      {...rest}
    />
  )
}
