import { cn } from '../../lib/cn'
import type { InputProps } from '../../utils/interfaces'

export function Input({
  ref,
  hasError = false,
  leftIcon,
  rightElement,
  className,
  type = 'text',
  ...rest
}: InputProps) {
  return (
    <div className="relative flex items-center">
      {leftIcon && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 inline-flex text-slate-400"
        >
          {leftIcon}
        </span>
      )}
      <input
        ref={ref}
        type={type}
        aria-invalid={hasError || undefined}
        className={cn(
          'block w-full rounded-lg border bg-white py-2.5 text-sm text-slate-900 placeholder:text-slate-400',
          'transition-colors focus:outline-none focus:ring-2',
          'disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500',
          leftIcon ? 'pl-10' : 'pl-3.5',
          rightElement ? 'pr-10' : 'pr-3.5',
          hasError
            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
            : 'border-slate-300 hover:border-slate-400 focus:border-indigo-600 focus:ring-indigo-500/20',
          className,
        )}
        {...rest}
      />
      {rightElement && (
        <div className="absolute right-2.5 flex items-center">{rightElement}</div>
      )}
    </div>
  )
}
