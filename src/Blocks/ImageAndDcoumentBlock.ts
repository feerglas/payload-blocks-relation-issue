import { Block } from 'payload'

// Example: Magazine Detail

export const ImageAndDocumentBlock: Block = {
  fields: [
    {
      name: 'image',
      relationTo: ['images', 'documents'],
      required: true,
      type: 'relationship',
    },
  ],
  slug: 'imageAndDocumentBlock',
}
