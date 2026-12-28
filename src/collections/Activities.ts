import type { CollectionConfig } from 'payload'

export const Activities: CollectionConfig = {
  slug: 'activities',
  labels: {
    singular: 'Kegiatan',
    plural: 'Kegiatan',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'date', 'order', 'isFeaturedOnHome'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      label: 'Judul Kegiatan',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      label: 'Kategori',
      type: 'text',
      required: true,
      admin: {
        description: 'Isi bebas, contoh: Edukasi, Lingkungan, Budaya, Digital, Kesehatan',
      },
    },
    {
      name: 'narrativeHook',
      label: 'Sub-kalimat / Highlight Singkat (Opsional)',
      type: 'text',
      required: false,
    },
    {
      name: 'status',
      label: 'Status Pelaksanaan',
      type: 'select',
      required: true,
      defaultValue: 'upcoming',
      options: [
        { label: 'Akan Datang', value: 'upcoming' },
        { label: 'Terlaksana', value: 'completed' },
      ],
    },
    {
      name: 'date',
      label: 'Tanggal Pelaksanaan',
      type: 'text',
      required: true,
      admin: {
        description: 'Contoh: "Juli 2027" atau "14 Juli 2027"',
      },
    },
    {
      name: 'location',
      label: 'Lokasi',
      type: 'text',
      required: true,
    },
    {
      name: 'targetAudience',
      label: 'Target Peserta',
      type: 'text',
      required: true,
    },
    {
      name: 'shortDescription',
      label: 'Deskripsi Singkat',
      type: 'textarea',
      required: true,
    },
    {
      name: 'fullDescription',
      label: 'Deskripsi Lengkap',
      type: 'textarea',
      required: true,
    },
    {
      name: 'photo',
      label: 'Foto Kegiatan',
      type: 'upload',
      relationTo: 'media-kegiatan',
      required: false,
    },
    {
      name: 'isFeaturedOnHome',
      label: 'Tampilkan di Homepage',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'isClimax',
      label: 'Jadikan Sorotan Utama (Tampil Lebar di Bawah Daftar)',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'order',
      label: 'Urutan Tampil',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
