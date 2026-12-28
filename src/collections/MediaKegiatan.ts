import type { CollectionConfig } from 'payload'

export const MediaKegiatan: CollectionConfig = {
  slug: 'media-kegiatan',
  labels: {
    singular: 'Media Kegiatan',
    plural: 'Media Kegiatan',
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
    staticDir: 'media/kegiatan',
  },
}
