import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, Button, FormField, Input } from '../../../components/ui'
import { cn } from '../../../lib/cn'
import type { LoginFormProps, LoginFormValues } from '../../../utils/interfaces'
import { useLoginMutation } from '../hooks/useLoginMutation'
import { loginSchema } from '../schemas/loginSchema'
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
} from './AuthIcons'

export function LoginForm({ className }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const { mutate, isPending, errorMessage, reset: resetMutation } =
    useLoginMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: LoginFormValues) => {
    resetMutation()
    mutate({
      email: values.email,
      password: values.password,
    })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn('space-y-5', className)}
    >
      {errorMessage && (
        <Alert variant="error" title="Sign in failed">
          {errorMessage}
        </Alert>
      )}

      <FormField
        htmlFor="login-email"
        label="Work Email"
        required
        error={errors.email?.message}
      >
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          hasError={Boolean(errors.email)}
          leftIcon={<MailIcon />}
          disabled={isPending}
          {...register('email', {
            onChange: () => {
              if (errorMessage) resetMutation()
            },
          })}
        />
      </FormField>

      <FormField
        htmlFor="login-password"
        label="Password"
        required
        error={errors.password?.message}
      >
        <Input
          id="login-password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Enter your password"
          hasError={Boolean(errors.password)}
          leftIcon={<LockIcon />}
          disabled={isPending}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              disabled={isPending}
              className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            >
              {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
            </button>
          }
          {...register('password', {
            onChange: () => {
              if (errorMessage) resetMutation()
            },
          })}
        />
      </FormField>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={isPending}
        loadingText="Signing in..."
        rightIcon={<ArrowRightIcon />}
      >
        Sign in to Console
      </Button>
    </form>
  )
}
