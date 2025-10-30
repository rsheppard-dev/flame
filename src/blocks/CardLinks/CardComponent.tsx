import { CardLinksBlock } from '@/payload-types'
import RichText from '@/components/RichText'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { MoveRight } from 'lucide-react'
import { cn } from '@/utilities/ui'

type CardComponentProps = CardLinksBlock['cards'][0] & { index: number }

export default function CardComponent({ index, ...props }: CardComponentProps) {
  const { image, title, description, link } = props
  const isEven = index % 2 === 0

  return (
    <div className="grid w-full gap-10 md:grid-cols-2 md:gap-16 items-stretch">
      <Media
        resource={image}
        className={cn('h-full w-full min-w-0', {
          'md:order-1': isEven,
          'md:order-2': !isEven,
        })}
        pictureClassName="block h-full w-full"
        imgClassName="h-full w-full object-cover h-[600px]"
      />
      <div
        className={cn('bg-card flex h-full min-w-0 flex-col justify-center gap-6 py-8', {
          'md:order-2': isEven,
          'md:order-1': !isEven,
        })}
      >
        <div className="relative">
          <div className="absolute origin-right -left-44 top-3 w-40 h-px bg-black" />
          <h2 className="font-semibold text-2xl">{title}</h2>
        </div>
        <RichText data={description} enableGutter={false} className="text-muted-foreground" />
        <CMSLink {...link} className="flex gap-2 font-semibold group">
          <MoveRight
            aria-hidden
            className="group-hover:translate-x-1 transition-transform size-5"
          />
        </CMSLink>
      </div>
    </div>
  )
}
