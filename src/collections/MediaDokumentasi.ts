import type { CollectionConfig } from 'payload'

export const MediaDokumentasi: CollectionConfig = {
  slug: 'media-dokumentasi',
  labels: {
    singular: 'Media Dokumentasi',
    plural: 'Media Dokumentasi',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    staticDir: 'media/dokumentasi',
  },
}
