import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Steps: Block = {
  slug: 'steps',
  labels: {
    singular: 'Steps',
    plural: 'Steps',
  },
  fields: [
    {
      name: 'steps',
      type: 'array',
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'content',
          type: 'richText',
          editor: lexicalEditor({
            features: ({ rootFeatures }) => {
              return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
            },
          }),
          label: false,
          required: true,
        },
      ],
      required: true,
      minRows: 2,
    },
  ],
  interfaceName: 'StepsBlock',
}
