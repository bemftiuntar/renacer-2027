import type { CollectionConfig } from 'payload'

export const Documentation: CollectionConfig = {
  slug: 'documentation',
  labels: {
    singular: 'Dokumentasi',
    plural: 'Dokumentasi',
  },
  admin: {
    useAsTitle: 'caption',
    defaultColumns: ['caption', 'displayStyle', 'takenDate', 'isFeaturedOnHome', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'photo',
      label: 'Foto Dokumentasi',
      type: 'upload',
      relationTo: 'media-dokumentasi',
      required: false,
    },
    {
      name: 'caption',
      label: 'Keterangan Foto',
      type: 'text',
      required: true,
    },
    {
      name: 'activity',
      label: 'Kegiatan Terkait',
      type: 'relationship',
      relationTo: 'activities',
      required: false,
    },
    {
      name: 'takenDate',
      label: 'Tanggal Pengambilan',
      type: 'text',
      required: true,
      admin: {
        description: 'Contoh: "Juli 2027" atau "16 Juli 2027"',
      },
    },
    {
      name: 'displayStyle',
      label: 'Gaya Rasio Tampilan',
      type: 'select',
      required: true,
      defaultValue: 'landscape',
      options: [
        { label: 'Portrait (3:4)', value: 'portrait' },
        { label: 'Landscape (4:3)', value: 'landscape' },
        { label: 'Square (1:1)', value: 'square' },
        { label: 'Wide (16:10)', value: 'wide' },
      ],
    },
    {
      name: 'isFeaturedOnHome',
      label: 'Tampilkan di Cuplikan Beranda',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'order',
      label: 'Urutan Tampil',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
