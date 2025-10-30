import type React from 'react'
import type { Page } from '@/payload-types'

import { getCachedDocument } from '@/utilities/getDocument'
import { getCachedRedirects } from '@/utilities/getRedirects'
import { notFound, redirect } from 'next/navigation'

interface Props {
  disableNotFound?: boolean
  url: string
}

/* This component helps us with SSR based dynamic redirects */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const redirectItem = redirects.find((redirect) => redirect.from === url)

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    let redirectUrl: string

    const reference = redirectItem.to?.reference

    if (reference) {
      if (typeof reference.value === 'string') {
        const document = (await getCachedDocument(reference.relationTo, reference.value)()) as Page
        const slug = document?.slug || ''
        redirectUrl = slug === 'home' ? '/' : `/${slug}`
      } else if (typeof reference.value === 'object' && reference.value?.slug) {
        const slug = reference.value.slug
        redirectUrl = slug === 'home' ? '/' : `/${slug}`
      }
    }

    if (redirectUrl) redirect(redirectUrl)
  }

  if (disableNotFound) return null

  notFound()
}
