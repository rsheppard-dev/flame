import { link } from '@/fields/link'
import { Block } from 'payload'

export const LogoCarousel: Block = {
  slug: 'carousel',
  labels: {
    singular: 'Logo Carousel',
    plural: 'Logo Carousels',
  },
  fields: [
    {
      name: 'logos',
      type: 'array',
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
        },
        link({ appearances: false, overrides: { required: false } }),
      ],
    },
    {
      name: 'carouselSpeed',
      type: 'number',
      defaultValue: 15,
      min: 1,
      max: 35,
      admin: {
        description: 'Speed of the accreditation carousel in seconds.',
        position: 'sidebar',
      },
    },
  ],
  interfaceName: 'LogoCarouselBlock',
}
