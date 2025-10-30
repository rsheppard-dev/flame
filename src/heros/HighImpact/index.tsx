import React from 'react'
import type { Page } from '@/payload-types'

import { Media } from '@/components/Media'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import * as motion from 'motion/react-client'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="container relative h-[600px]">
      <div className="select-none bg-black/30 absolute inset-0">
        {media && typeof media === 'object' && (
          <Media fill imgClassName="-z-10 object-cover" priority resource={media} />
        )}
      </div>
      <div className="container z-10 absolute inset-0 flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.3, type: 'spring', stiffness: 100 }}
          viewport={{ once: true }}
          className="md:max-w-1/2"
        >
          {richText && (
            <RichText
              className="hero-richtext text-4xl font-bold text-white text-balance space-y-4"
              data={richText}
              enableGutter={false}
              enableProse={false}
            />
          )}
          {Array.isArray(links) &&
            links.map(({ id, link }) =>
              link ? (
                <CMSLink
                  key={id}
                  {...link}
                  className="mt-6 inline-block bg-transparent text-white font-semibold text-lg hover:bg-primary hover:text-white border border-white"
                  appearance={'outline'}
                />
              ) : null,
            )}
        </motion.div>
      </div>
    </div>
  )
}
