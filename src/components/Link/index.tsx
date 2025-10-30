import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page } from '@/payload-types'

type CMSLinkType = {
  // CMS can provide an appearance value 'outline-solid' (see fields/link.ts)
  // normalize it to the UI variant 'outline' before passing to Button.
  appearance?: 'inline' | ButtonProps['variant'] | 'outline-solid'
  children?: React.ReactNode
  className?: string
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages'
    value: Page | string | number
  } | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'inline',
    children,
    className,
    label,
    newTab,
    reference,
    size: sizeFromProps,
    url,
  } = props

  const href =
    type === 'reference' && typeof reference?.value === 'object' && reference.value.slug
      ? `/${reference.value.slug}`
      : url

  if (!href) return null

  // Normalize CMS appearance values to UI variants
  const normalizedAppearance = appearance === 'outline-solid' ? 'outline' : appearance

  const size = normalizedAppearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}
  const hasChildren = React.Children.count(children) > 0
  const accessibilityProps = hasChildren && label ? { 'aria-label': label } : {}
  const linkLabel = hasChildren ? null : label

  /* Ensure we don't break any styles set by richText */
  if (normalizedAppearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} {...newTabProps} {...accessibilityProps}>
        {linkLabel && linkLabel}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={normalizedAppearance as ButtonProps['variant']}>
      <Link className={cn(className)} href={href || url || ''} {...newTabProps} {...accessibilityProps}>
        {linkLabel && linkLabel}
        {children && children}
      </Link>
    </Button>
  )
}
