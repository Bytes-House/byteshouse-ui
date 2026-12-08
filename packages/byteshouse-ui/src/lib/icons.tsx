import type { SVGProps } from 'react'

const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const CheckIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={3} {...props}><path d="M20 6 9 17l-5-5" /></svg>
)
export const MinusIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={3} {...props}><path d="M5 12h14" /></svg>
)
export const ChevronDownIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}><path d="m6 9 6 6 6-6" /></svg>
)
export const ChevronUpIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}><path d="m18 15-6-6-6 6" /></svg>
)
export const ChevronRightIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}><path d="m9 18 6-6-6-6" /></svg>
)
export const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...props}><path d="M18 6 6 18M6 6l12 12" /></svg>
)
export const DotIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...base} fill="currentColor" stroke="none" {...props}><circle cx="12" cy="12" r="4" /></svg>
)
