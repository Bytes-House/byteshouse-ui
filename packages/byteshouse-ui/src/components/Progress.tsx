'use client'

import * as React from 'react'
import { Progress as ProgressPrimitive } from 'radix-ui'
import { cx } from '../lib/cx'

/**
 * The indicator grows in width, so its rounded end stays crisp at any
 * thickness. It takes the success color once the value reaches max.
 */
export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(function Progress({ className, value, max = 100, ...props }, ref) {
  const percent = Math.min(100, Math.max(0, ((value ?? 0) / max) * 100))
  return (
    <ProgressPrimitive.Root ref={ref} data-slot="progress" value={value} max={max} className={cx('bh-progress', className)} {...props}>
      <ProgressPrimitive.Indicator className="bh-progress-indicator" style={{ width: `${percent}%` }} />
    </ProgressPrimitive.Root>
  )
})
