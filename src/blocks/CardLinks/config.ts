import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { link } from '@/fields/link'

export const CardLinks: Block = {
  slug: 'cardLinks',
  labels: {
    singular: 'Card Links',
    plural: 'Card Links',
  },
  fields: [
    {
      type: 'array',
      name: 'cards',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
          required: true,
        },
        link({
          appearances: false,
        }),
      ],
      minRows: 1,
      required: true,
    },
  ],
  interfaceName: 'CardLinksBlock',
}
