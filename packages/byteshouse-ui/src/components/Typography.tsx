import type { ElementType, ReactNode } from 'react'

type TypographyVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'muted'

interface TypographyProps {
  variant?: TypographyVariant
  as?: ElementType
  children: ReactNode
  className?: string
}

const styles: Record<TypographyVariant, string> = {
  display: 'font-bold tracking-tight',
  h1:      'font-bold tracking-tight',
  h2:      'font-semibold tracking-tight',
  h3:      'font-semibold',
  body:    'font-normal',
  small:   'font-normal',
  muted:   'font-normal',
}

const cssVars: Record<TypographyVariant, { fontSize: string; lineHeight: string; color?: string }> = {
  display: { fontSize: 'var(--text-display)', lineHeight: 'var(--leading-tight)' },
  h1:      { fontSize: 'var(--text-3xl)',     lineHeight: 'var(--leading-tight)' },
  h2:      { fontSize: 'var(--text-2xl)',     lineHeight: 'var(--leading-tight)' },
  h3:      { fontSize: 'var(--text-xl)',      lineHeight: 'var(--leading-normal)' },
  body:    { fontSize: 'var(--text-base)',    lineHeight: 'var(--leading-relaxed)' },
  small:   { fontSize: 'var(--text-sm)',      lineHeight: 'var(--leading-normal)' },
  muted:   { fontSize: 'var(--text-sm)',      lineHeight: 'var(--leading-normal)', color: 'var(--color-text-secondary)' },
}

const defaultTag: Record<TypographyVariant, ElementType> = {
  display: 'h1',
  h1:      'h1',
  h2:      'h2',
  h3:      'h3',
  body:    'p',
  small:   'p',
  muted:   'p',
}

export function Typography({ variant = 'body', as, children, className }: TypographyProps) {
  const Tag = as ?? defaultTag[variant]
  const { fontSize, lineHeight, color } = cssVars[variant]

  return (
    <Tag
      className={`${styles[variant]} ${className ?? ''}`}
      style={{ fontSize, lineHeight, color: color ?? 'var(--color-text)', margin: 0 }}
    >
      {children}
    </Tag>
  )
}
