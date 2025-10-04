import type { CollectionConfig } from 'payload'
import { ImageBlock } from '@/Blocks/ImageBlock'
import { ImageAndDocumentBlock } from '@/Blocks/ImageAndDcoumentBlock'

export const AltPages: CollectionConfig = {
  slug: 'altpages',
  access: {
    create: () => true,
    delete: () => true,
    read: () => true,
    update: () => true,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
      defaultValue: 'home',
      index: true,
    },
    {
      hasMany: true,
      label: 'Select an image',
      name: 'image',
      relationTo: ['images'],
      required: true,
      type: 'relationship',
    },
    {
      blocks: [ImageBlock],
      label: 'Content',
      name: 'contentImage',
      type: 'blocks',
    },
    {
      blocks: [ImageAndDocumentBlock],
      label: 'Content',
      name: 'contentImageAndDocument',
      type: 'blocks',
    },
  ],
  versions: {
    drafts: {
      autosave: {
        interval: 1000,
      },
      schedulePublish: false,
    },
    maxPerDoc: 50,
  },
}
