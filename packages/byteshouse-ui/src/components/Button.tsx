'use client'

import * as React from 'react'
import { Slot } from 'radix-ui'
import { cx } from '../lib/cx'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** `default` is an alias of `primary`. */
  variant?: ButtonVariant | 'default'
  /** `default` is an alias of `md`. */
  size?: ButtonSize | 'default'
  /** Shows a spinner and disables the button. */
  loading?: boolean
  /** Renders the child element (a link, for instance) with the button look. */
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading = false, asChild = false, disabled, className, children, ...props },
  ref,
) {
  const Comp = asChild ? Slot.Root : 'button'
  const resolvedVariant = variant === 'default' ? 'primary' : variant
  const resolvedSize = size === 'default' ? 'md' : size

  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      className={cx('bh-button', className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-disabled={asChild && (disabled || loading) ? true : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading && <span className="bh-spinner" aria-hidden="true" />}
          {children}
        </>
      )}
    </Comp>
  )
})
