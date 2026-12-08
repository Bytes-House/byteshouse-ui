'use client'

import * as React from 'react'
import { Progress as ProgressPrimitive } from 'radix-ui'
import { cx } from '../lib/cx'

export interface ProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  /**
   * Draws one segment per step instead of a continuous fill. `value` and `max`
   * are then step counts: `value={3} max={4} steps` fills three of four.
   */
  steps?: boolean
}

/**
 * Radix Progress. The track paints its own fill (a gradient, or one segment
 * per step): no child box sits on top of it, so a fractional page zoom cannot
 * leave a dark sliver under the bar, which an overlaid indicator did in
 * Firefox. Turns the success color when complete.
 */
export const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  function Progress({ className, value, max = 100, steps = false, style, ...props }, ref) {
    const done = Math.min(max, Math.max(0, value ?? 0))
    const percent = (done / max) * 100
    const complete = done >= max

    return (
      <ProgressPrimitive.Root
        ref={ref}
        data-slot="progress"
        data-complete={complete ? '' : undefined}
        data-steps={steps ? '' : undefined}
        value={value}
        max={max}
        className={cx('bh-progress', className)}
        style={steps ? style : ({ ...style, '--bh-progress-value': `${percent}%` } as React.CSSProperties)}
        {...props}
      >
        {steps &&
          Array.from({ length: max }, (_, index) => (
            <span key={index} className="bh-progress-step" data-filled={index < done ? '' : undefined} />
          ))}
      </ProgressPrimitive.Root>
    )
  },
)
