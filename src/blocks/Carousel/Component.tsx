import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { LogoCarouselBlock as LogoCarouselBlockProps } from '@/payload-types'

export const LogoCarouselBlock: React.FC<LogoCarouselBlockProps> = ({ logos, carouselSpeed }) => {
  return (
    <div
      id="logos"
      className="container overflow-hidden py-6 whitespace-nowrap group relative before:absolute before:top-0 before:left-0 before:md:w-[100px] before:h-full before:z-10 before:bg-linear-to-r before:from-white before:to-transparent before:pointer-events-none after:absolute after:top-0 after:right-0 after:md:w-[100px] after:h-full after:z-10 after:bg-linear-to-l after:from-white after:to-transparent after:pointer-events-none"
    >
      <div
        className="animate-slide inline-block group-hover:pause"
        style={{ animationDuration: `${carouselSpeed}s` }}
      >
        {logos?.map((logo) => (
          <CMSLink
            key={logo.id}
            {...logo.link}
            className="relative h-28 w-28 inline-block mx-10 lg:mx-24"
          >
            <Media resource={logo.logo} fill imgClassName="object-contain" size="112px" />
          </CMSLink>
        ))}
      </div>
      <div
        className="animate-slide inline-block group-hover:pause"
        style={{ animationDuration: `${carouselSpeed}s` }}
      >
        {logos?.map((logo) => (
          <CMSLink
            key={logo.id}
            {...logo.link}
            className="relative h-28 w-28 inline-block mx-10 lg:mx-24"
          >
            <Media resource={logo.logo} fill imgClassName="object-contain" size="112px" />
          </CMSLink>
        ))}
      </div>
    </div>
  )
}
