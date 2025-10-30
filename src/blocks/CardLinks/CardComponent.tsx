import { CardLinksBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { MoveRight } from 'lucide-react'
import { cn } from '@/utilities/ui'
import * as motion from 'motion/react-client'
import type { Easing } from 'motion'

type CardComponentProps = CardLinksBlock['cards'][0] & { index: number }

const viewportOptions = { once: true, amount: 0.25 }
const easeOut: Easing = [0, 0, 0.58, 1] as const

export default function CardComponent({ index, ...props }: CardComponentProps) {
  const { image, title, description, link } = props
  const isEven = index % 2 === 0

  const imageInitialX = isEven ? -120 : 120
  const contentInitialX = isEven ? 120 : -120

  return (
    <div
      className={cn('flex w-full flex-col items-stretch md:gap-16 h-[600px]', {
        'md:flex-row': isEven,
        'md:flex-row-reverse': !isEven,
      })}
    >
      <motion.div
        className="flex-1 basis-0 min-h-[360px] min-w-0 md:w-1/2"
        initial={{ opacity: 0, x: imageInitialX }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: easeOut }}
        viewport={viewportOptions}
      >
        <Media
          resource={image}
          className="h-full w-full"
          pictureClassName="block h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
      </motion.div>

      <motion.div
        className="flex flex-1 basis-0 min-w-0 flex-col justify-center bg-card gap-6 py-6 md:w-1/2"
        initial={{ opacity: 0, x: contentInitialX }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: easeOut, delay: 0.15 }}
        viewport={viewportOptions}
      >
        <motion.div
          className="relative container"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: easeOut, delay: 0.3 }}
          viewport={viewportOptions}
        >
          <motion.h2
            className="text-2xl font-semibold w-fit"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: easeOut, delay: 0.5 }}
            viewport={viewportOptions}
          >
            {title}
          </motion.h2>
          <motion.div
            className={cn(
              'absolute hidden h-px w-1/2 -translate-y-1/2 bg-black md:block',
              'top-1/2 z-50',
              {
                'right-full origin-right md:translate-x-2 lg:translate-x-4': isEven,
                'left-full origin-left md:-translate-x-10 lg:-translate-x-20': !isEven,
              },
            )}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.3, ease: easeOut, delay: 0.7 }}
            viewport={viewportOptions}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: easeOut, delay: 0.6 }}
          viewport={viewportOptions}
        >
          <RichText
            data={description}
            enableGutter={false}
            enableProse={false}
            className="text-muted-foreground container"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: easeOut, delay: 0.7 }}
          viewport={viewportOptions}
          className="container"
        >
          <CMSLink {...link} className="group flex gap-2 font-semibold uppercase">
            VIEW MORE
            <MoveRight
              aria-hidden
              className="size-5 transition-transform group-hover:translate-x-1"
            />
          </CMSLink>
        </motion.div>
      </motion.div>
    </div>
  )
}
