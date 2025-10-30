import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

import type { Header } from '@/payload-types'
import { Mail, Phone } from 'lucide-react'
import { DataFromGlobalSlug } from 'payload'
import Link from 'next/link'
import { Media } from '@/components/Media'
import { HeaderNav } from './Nav'

export async function Header() {
  const { logo, email, phone, navItems }: Header = (await getCachedGlobal(
    'header',
    1,
  )()) as DataFromGlobalSlug<'header'>

  return (
    <header>
      <div className="bg-secondary-background py-2 px-4">
        <div className="container flex items-center justify-end space-x-6 text-sm">
          <a href={`mailto:${email}`} className="group">
            <Mail
              className="inline-block mr-2 stroke-secondary h-5 w-5 sm:h-4 sm:w-4 group-hover:-top-px relative transition-transform"
              aria-hidden
            />
            <span className="text-white hidden sm:inline-block">{email}</span>
          </a>
          <a href={`tel:${phone}`} className="group">
            <Phone
              className="inline-block mr-2 stroke-secondary h-5 w-5 sm:h-4 sm:w-4 group-hover:rotate-12 transition-transform"
              aria-hidden
            />
            <span className="text-white hidden sm:inline-block">{phone}</span>
          </a>
        </div>
      </div>

      <div className="container flex items-center justify-between py-8">
        <Link href="/" aria-label="Home">
          <Media priority className="h-auto w-28" resource={logo} />
        </Link>

        <HeaderNav navItems={navItems} />
      </div>
    </header>
  )
}
