import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { ChevronDown, Menu } from 'lucide-react'

export const HeaderNav: React.FC<{ navItems: HeaderType['navItems'] }> = ({ navItems }) => {
  if (!navItems || navItems.length === 0) return null

  return (
    <>
      <nav className="hidden md:flex items-center justify-end space-x-8">
        {navItems.map((link) =>
          link.style === 'button' ? (
            <CMSLink
              key={link.id}
              appearance="outline"
              {...link.link}
              className="font-semibold hover:bg-secondary hover:border-primary"
            />
          ) : (
            <CMSLink
              key={link.id}
              className="animate-underline inline-flex gap-1 items-center font-semibold"
              {...link.link}
            >
              {link.link.label}
              {!!link.hasDropdown && (
                <ChevronDown className="ml-1 h-4 w-4 stroke-foreground" aria-hidden />
              )}
            </CMSLink>
          ),
        )}
      </nav>

      {/* mobile menu */}
      <nav className="md:hidden flex items-center justify-end space-x-4">
        <Menu className="h-6 w-6 stroke-foreground" aria-hidden />
      </nav>
    </>
  )
}
