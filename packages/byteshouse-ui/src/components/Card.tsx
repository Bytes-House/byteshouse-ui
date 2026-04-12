import type { HTMLAttributes, ReactNode } from 'react'

type CardVariant = 'default' | 'flat' | 'ghost'

// ─── Card ────────────────────────────────────────────────────────────────────

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  hoverable?: boolean
  children: ReactNode
}

const cardVariantStyle: Record<CardVariant, Record<string, string>> = {
  default: {
    background: 'var(--color-surface)',
    boxShadow: 'var(--shadow-sm)',
    border: 'none',
  },
  flat: {
    background: 'var(--color-surface)',
    boxShadow: 'none',
    border: '1px solid var(--color-border-subtle)',
  },
  ghost: {
    background: 'transparent',
    boxShadow: 'none',
    border: '1px solid var(--color-border-subtle)',
  },
}

export function Card({ variant = 'default', hoverable = false, children, className, style, ...props }: CardProps) {
  return (
    <div
      className={`${hoverable ? 'transition-shadow cursor-pointer' : ''} ${className ?? ''}`}
      style={{
        ...cardVariantStyle[variant],
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        fontFamily: 'var(--font-sans)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── CardHeader ──────────────────────────────────────────────────────────────

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardHeader({ children, className, style, ...props }: CardHeaderProps) {
  return (
    <div
      className={`flex flex-col gap-1 ${className ?? ''}`}
      style={{
        padding: 'var(--space-6) var(--space-6) 0',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── CardTitle ───────────────────────────────────────────────────────────────

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode
}

export function CardTitle({ children, className, style, ...props }: CardTitleProps) {
  return (
    <h3
      className={`${className ?? ''}`}
      style={{
        fontSize: 'var(--text-lg)',
        fontWeight: 'var(--font-semibold)',
        lineHeight: 'var(--leading-tight)',
        color: 'var(--color-text)',
        margin: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </h3>
  )
}

// ─── CardDescription ─────────────────────────────────────────────────────────

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode
}

export function CardDescription({ children, className, style, ...props }: CardDescriptionProps) {
  return (
    <p
      className={`${className ?? ''}`}
      style={{
        fontSize: 'var(--text-sm)',
        color: 'var(--color-text-secondary)',
        lineHeight: 'var(--leading-normal)',
        margin: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </p>
  )
}

// ─── CardContent ─────────────────────────────────────────────────────────────

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardContent({ children, className, style, ...props }: CardContentProps) {
  return (
    <div
      className={`${className ?? ''}`}
      style={{
        padding: 'var(--space-6)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── CardFooter ──────────────────────────────────────────────────────────────

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function CardFooter({ children, className, style, ...props }: CardFooterProps) {
  return (
    <div
      className={`flex items-center ${className ?? ''}`}
      style={{
        padding: 'var(--space-4) var(--space-6)',
        borderTop: '1px solid var(--color-border-subtle)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
