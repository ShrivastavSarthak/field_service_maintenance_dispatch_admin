import { cn } from '../../lib/cn'
import type {
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
} from '../../utils/interfaces'

export function Card({ className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-200 bg-white shadow-sm',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...rest }: CardHeaderProps) {
  return (
    <div className={cn('px-6 pt-6 pb-4', className)} {...rest}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...rest }: CardTitleProps) {
  return (
    <h2
      className={cn(
        'text-xl font-semibold tracking-tight text-slate-900',
        className,
      )}
      {...rest}
    >
      {children}
    </h2>
  )
}

export function CardDescription({
  className,
  children,
  ...rest
}: CardDescriptionProps) {
  return (
    <p className={cn('mt-1 text-sm text-slate-500', className)} {...rest}>
      {children}
    </p>
  )
}

export function CardContent({ className, children, ...rest }: CardContentProps) {
  return (
    <div className={cn('px-6 pb-6', className)} {...rest}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...rest }: CardFooterProps) {
  return (
    <div
      className={cn(
        'border-t border-slate-100 bg-slate-50/70 px-6 py-4 rounded-b-2xl',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
