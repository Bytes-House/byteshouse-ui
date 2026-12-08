'use client'

import * as React from 'react'
import { AlertDialog as AlertDialogPrimitive, Dialog as DialogPrimitive } from 'radix-ui'
import { cx } from '../lib/cx'
import { XIcon } from '../lib/icons'
import type { ButtonVariant } from './Button'

/* ─── Dialog ──────────────────────────────────────────────────────────────── */

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogPortal = DialogPrimitive.Portal
export const DialogClose = DialogPrimitive.Close

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(function DialogOverlay({ className, ...props }, ref) {
  return <DialogPrimitive.Overlay ref={ref} data-slot="dialog-overlay" className={cx('bh-overlay', className)} {...props} />
})

export interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  showCloseButton?: boolean
  /** Accessible name of the close button, in the product's language. */
  closeLabel?: string
}

export const DialogContent = React.forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, DialogContentProps>(
  function DialogContent({ className, children, showCloseButton = true, closeLabel = 'Close', ...props }, ref) {
    return (
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content ref={ref} data-slot="dialog-content" className={cx('bh-dialog', className)} {...props}>
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close className="bh-dialog-close" aria-label={closeLabel}>
              <XIcon />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    )
  },
)

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-header" className={cx('bh-dialog-header', className)} {...props} />
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="dialog-footer" className={cx('bh-dialog-footer', className)} {...props} />
}

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return <DialogPrimitive.Title ref={ref} data-slot="dialog-title" className={cx('bh-dialog-title', className)} {...props} />
})

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <DialogPrimitive.Description ref={ref} data-slot="dialog-description" className={cx('bh-dialog-description', className)} {...props} />
  )
})

/* ─── AlertDialog ─────────────────────────────────────────────────────────── */

export const AlertDialog = AlertDialogPrimitive.Root
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger
export const AlertDialogPortal = AlertDialogPrimitive.Portal

export const AlertDialogOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(function AlertDialogOverlay({ className, ...props }, ref) {
  return <AlertDialogPrimitive.Overlay ref={ref} data-slot="alert-dialog-overlay" className={cx('bh-overlay', className)} {...props} />
})

export const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(function AlertDialogContent({ className, ...props }, ref) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content ref={ref} data-slot="alert-dialog-content" className={cx('bh-dialog', className)} {...props} />
    </AlertDialogPortal>
  )
})

export const AlertDialogHeader = DialogHeader
export const AlertDialogFooter = DialogFooter

export const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(function AlertDialogTitle({ className, ...props }, ref) {
  return <AlertDialogPrimitive.Title ref={ref} data-slot="alert-dialog-title" className={cx('bh-dialog-title', className)} {...props} />
})

export const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(function AlertDialogDescription({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      data-slot="alert-dialog-description"
      className={cx('bh-dialog-description', className)}
      {...props}
    />
  )
})

type ActionProps<T extends React.ElementType> = React.ComponentPropsWithoutRef<T> & { variant?: ButtonVariant }

export const AlertDialogAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  ActionProps<typeof AlertDialogPrimitive.Action>
>(function AlertDialogAction({ className, variant = 'primary', ...props }, ref) {
  return (
    <AlertDialogPrimitive.Action ref={ref} data-variant={variant} data-size="md" className={cx('bh-button', className)} {...props} />
  )
})

export const AlertDialogCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  ActionProps<typeof AlertDialogPrimitive.Cancel>
>(function AlertDialogCancel({ className, variant = 'outline', ...props }, ref) {
  return (
    <AlertDialogPrimitive.Cancel ref={ref} data-variant={variant} data-size="md" className={cx('bh-button', className)} {...props} />
  )
})
