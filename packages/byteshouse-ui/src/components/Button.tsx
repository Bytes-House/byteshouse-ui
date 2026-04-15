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
      background: 'var(--bh-color-accent)',
      color: 'var(--bh-color-on-accent)',
    },
  },
  secondary: {
    base: '',
    style: {
      background: 'var(--bh-color-surface-raised)',
      color: 'var(--bh-color-text)',
      border: '1px solid var(--bh-color-border)',
    },
  },
  outline: {
    base: '',
    style: {
      background: 'transparent',
      color: 'var(--bh-color-text)',
      border: '1px solid var(--bh-color-border)',
    },
  },
  ghost: {
    base: '',
    style: {
      background: 'transparent',
      color: 'var(--bh-color-text)',
      border: 'none',
    },
  },
  link: {
    base: 'underline-offset-4 hover:underline',
    style: {
      background: 'transparent',
      color: 'var(--bh-color-accent)',
      border: 'none',
      padding: '0',
      height: 'auto',
      minHeight: 'unset',
    },
  },
  destructive: {
    base: '',
    style: {
      background: 'var(--bh-color-danger-subtle)',
      color: 'var(--bh-color-danger-text)',
      border: '1px solid var(--bh-color-danger)',
    },
  },
}

const sizeStyles: Record<ButtonSize, { className: string; style: Record<string, string> }> = {
  sm: {
    className: 'inline-flex items-center justify-center gap-1.5',
    style: {
      height: '28px',
      padding: '0 var(--bh-space-3)',
      fontSize: 'var(--bh-text-xs)',
      fontWeight: 'var(--bh-font-medium)',
      borderRadius: 'var(--bh-radius-xs)',
    },
  },
  md: {
    className: 'inline-flex items-center justify-center gap-2',
    style: {
      height: '34px',
      padding: '0 var(--bh-space-4)',
      fontSize: 'var(--bh-text-sm)',
      fontWeight: 'var(--bh-font-medium)',
      borderRadius: 'var(--bh-radius-sm)',
    },
  },
  lg: {
    className: 'inline-flex items-center justify-center gap-2',
    style: {
      height: '40px',
      padding: '0 var(--bh-space-8)',
      fontSize: 'var(--bh-text-sm)',
      fontWeight: 'var(--bh-font-medium)',
      borderRadius: 'var(--bh-radius-sm)',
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
        fontFamily: 'var(--bh-font-sans)',
        outline: 'none',
        border: variantStyle.border ?? 'none',
        transition: `opacity var(--bh-transition-base), background var(--bh-transition-base), color var(--bh-transition-base)`,
      }}
      onFocus={e => { e.currentTarget.style.boxShadow = 'var(--bh-focus-ring)' }}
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
