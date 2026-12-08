'use client'

import * as React from 'react'
import { Checkbox as CheckboxPrimitive, RadioGroup as RadioGroupPrimitive, Switch as SwitchPrimitive } from 'radix-ui'
import { cx } from '../lib/cx'
import { CheckIcon, MinusIcon } from '../lib/icons'

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(function Checkbox({ className, ...props }, ref) {
  return (
    <CheckboxPrimitive.Root ref={ref} data-slot="checkbox" className={cx('bh-checkbox', className)} {...props}>
      <CheckboxPrimitive.Indicator>
        {props.checked === 'indeterminate' ? <MinusIcon /> : <CheckIcon />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(function RadioGroup({ className, ...props }, ref) {
  return <RadioGroupPrimitive.Root ref={ref} data-slot="radio-group" className={cx('bh-radio-group', className)} {...props} />
})

export const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <RadioGroupPrimitive.Item ref={ref} data-slot="radio-group-item" className={cx('bh-radio', className)} {...props}>
      <RadioGroupPrimitive.Indicator className="bh-radio-indicator" />
    </RadioGroupPrimitive.Item>
  )
})

/** A radio option drawn as a selectable card. Put any content inside. */
export const RadioGroupCard = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>
>(function RadioGroupCard({ className, ...props }, ref) {
  return <RadioGroupPrimitive.Item ref={ref} data-slot="radio-group-card" className={cx('bh-radio-card', className)} {...props} />
})

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(function Switch({ className, ...props }, ref) {
  return (
    <SwitchPrimitive.Root ref={ref} data-slot="switch" className={cx('bh-switch', className)} {...props}>
      <SwitchPrimitive.Thumb className="bh-switch-thumb" />
    </SwitchPrimitive.Root>
  )
})
