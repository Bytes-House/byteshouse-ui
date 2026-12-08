'use client'

import * as React from 'react'
import { Label as LabelPrimitive } from 'radix-ui'
import { cx } from '../lib/cx'

export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(function Label({ className, ...props }, ref) {
  return <LabelPrimitive.Root ref={ref} data-slot="label" className={cx('bh-label', className)} {...props} />
})

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, type, ...props }, ref) {
    return <input ref={ref} type={type} data-slot="input" className={cx('bh-input', className)} {...props} />
  },
)

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...props }, ref) {
    return <textarea ref={ref} data-slot="textarea" className={cx('bh-textarea', className)} {...props} />
  },
)
