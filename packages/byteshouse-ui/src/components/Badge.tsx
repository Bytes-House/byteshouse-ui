import type { HTMLAttributes, ReactNode } from 'react'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
type BadgeSize = 'sm' | 'md'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  children: ReactNode
}

const variantStyle: Record<BadgeVariant, Record<string, string>> = {
  default: {
    background: 'var(--color-surface-raised)',
    color:      'var(--color-text-secondary)',
    border:     '1px solid var(--color-border-subtle)',
  },
  accent: {
    background: 'var(--color-accent-subtle)',
    color:      'var(--color-accent-text)',
    border:     '1px solid transparent',
  },
  success: {
    background: 'var(--color-success-subtle)',
    color:      'var(--color-success-text)',
    border:     '1px solid transparent',
  },
  warning: {
    background: 'var(--color-warning-subtle)',
    color:      'var(--color-warning-text)',
    border:     '1px solid transparent',
  },
  danger: {
    background: 'var(--color-danger-subtle)',
    color:      'var(--color-danger-text)',
    border:     '1px solid transparent',
  },
  info: {
    background: 'var(--color-info-subtle)',
    color:      'var(--color-info-text)',
    border:     '1px solid transparent',
  },
}

const sizeStyle: Record<BadgeSize, Record<string, string>> = {
  sm: {
    fontSize:     'var(--text-xs)',
    padding:      '2px var(--space-2)',
    borderRadius: 'var(--radius-xs)',
  },
  md: {
    fontSize:     'var(--text-xs)',
    fontWeight:   'var(--font-medium)',
    padding:      'var(--space-1) var(--space-3)',
    borderRadius: 'var(--radius-sm)',
  },
}

export function Badge({ variant = 'default', size = 'md', children, className, style, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap ${className ?? ''}`}
      style={{
        ...variantStyle[variant],
        ...sizeStyle[size],
        fontFamily: 'var(--font-sans)',
        lineHeight: 'var(--leading-normal)',
        transition: `background var(--transition-base), color var(--transition-base)`,
        marginLeft: 'var(--space-2)',
        verticalAlign: 'middle',
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  )
}
