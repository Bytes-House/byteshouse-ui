import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, { base: string; style: Record<string, string> }> = {
  primary: {
    base: '',
    style: {
      background: 'var(--color-accent)',
      color: 'var(--color-on-accent)',
    },
  },
  secondary: {
    base: '',
    style: {
      background: 'var(--color-surface-raised)',
      color: 'var(--color-text)',
      border: '1px solid var(--color-border)',
    },
  },
  outline: {
    base: '',
    style: {
      background: 'transparent',
      color: 'var(--color-text)',
      border: '1px solid var(--color-border)',
    },
  },
  ghost: {
    base: '',
    style: {
      background: 'transparent',
      color: 'var(--color-text)',
      border: 'none',
    },
  },
  link: {
    base: 'underline-offset-4 hover:underline',
    style: {
      background: 'transparent',
      color: 'var(--color-accent)',
      border: 'none',
      padding: '0',
      height: 'auto',
      minHeight: 'unset',
    },
  },
  destructive: {
    base: '',
    style: {
      background: 'var(--color-danger-subtle)',
      color: 'var(--color-danger-text)',
      border: '1px solid var(--color-danger)',
    },
  },
}

const sizeStyles: Record<ButtonSize, { className: string; style: Record<string, string> }> = {
  sm: {
    className: 'inline-flex items-center justify-center gap-1.5',
    style: {
      height: '28px',
      padding: '0 var(--space-3)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--font-medium)',
      borderRadius: 'var(--radius-xs)',
    },
  },
  md: {
    className: 'inline-flex items-center justify-center gap-2',
    style: {
      height: '34px',
      padding: '0 var(--space-4)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-medium)',
      borderRadius: 'var(--radius-sm)',
    },
  },
  lg: {
    className: 'inline-flex items-center justify-center gap-2',
    style: {
      height: '40px',
      padding: '0 var(--space-8)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--font-medium)',
      borderRadius: 'var(--radius-sm)',
    },
  },
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  className,
  ...props
}: ButtonProps) {
  const { base, style: variantStyle } = variantStyles[variant]
  const { className: sizeClass, style: sizeStyle } = sizeStyles[size]

  const isDisabled = disabled || loading

  return (
    <button
      disabled={isDisabled}
      aria-busy={loading}
      className={`${sizeClass} ${base} cursor-pointer ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''} ${className ?? ''}`}
      style={{
        ...variantStyle,
        ...sizeStyle,
        fontFamily: 'var(--font-sans)',
        outline: 'none',
        border: variantStyle.border ?? 'none',
        transition: `opacity var(--transition-base), background var(--transition-base), color var(--transition-base)`,
      }}
      onFocus={e => { e.currentTarget.style.boxShadow = 'var(--focus-ring)' }}
      onBlur={e => { e.currentTarget.style.boxShadow = 'none' }}
      {...props}
    >
      {loading ? (
        <>
          <span
            className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"
            aria-hidden="true"
          />
          {children}
        </>
      ) : children}
    </button>
  )
}
