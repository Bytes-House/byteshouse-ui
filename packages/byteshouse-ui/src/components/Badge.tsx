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
    background: 'var(--bh-color-surface-raised)',
    color:      'var(--bh-color-text-secondary)',
    border:     '1px solid var(--bh-color-border-subtle)',
  },
  accent: {
    background: 'var(--bh-color-accent-subtle)',
    color:      'var(--bh-color-accent-text)',
    border:     '1px solid transparent',
  },
  success: {
    background: 'var(--bh-color-success-subtle)',
    color:      'var(--bh-color-success-text)',
    border:     '1px solid transparent',
  },
  warning: {
    background: 'var(--bh-color-warning-subtle)',
    color:      'var(--bh-color-warning-text)',
    border:     '1px solid transparent',
  },
  danger: {
    background: 'var(--bh-color-danger-subtle)',
    color:      'var(--bh-color-danger-text)',
    border:     '1px solid transparent',
  },
  info: {
    background: 'var(--bh-color-info-subtle)',
    color:      'var(--bh-color-info-text)',
    border:     '1px solid transparent',
  },
}

const sizeStyle: Record<BadgeSize, Record<string, string>> = {
  sm: {
    fontSize:     'var(--bh-text-xs)',
    padding:      '2px var(--bh-space-2)',
    borderRadius: 'var(--bh-radius-xs)',
  },
  md: {
    fontSize:     'var(--bh-text-xs)',
    fontWeight:   'var(--bh-font-medium)',
    padding:      'var(--bh-space-1) var(--bh-space-3)',
    borderRadius: 'var(--bh-radius-sm)',
  },
}

export function Badge({ variant = 'default', size = 'md', children, className, style, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap ${className ?? ''}`}
      style={{
        ...variantStyle[variant],
        ...sizeStyle[size],
        fontFamily: 'var(--bh-font-sans)',
        lineHeight: 'var(--bh-leading-normal)',
        transition: `background var(--bh-transition-base), color var(--bh-transition-base)`,
        marginLeft: 'var(--bh-space-2)',
        verticalAlign: 'middle',
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  )
}
