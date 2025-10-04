import { Block } from 'payload'

// Example: Magazine Detail

export const ImageBlock: Block = {
  fields: [
    {
      name: 'image',
      relationTo: 'images',
      required: true,
      type: 'relationship',
    },
  ],
  slug: 'imageBlock',
}
