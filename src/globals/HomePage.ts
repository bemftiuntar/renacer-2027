import type { GlobalConfig } from 'payload'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Halaman Utama (Home)',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'hero',
      label: 'Babak 1 — Prolog / Hero',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: 'DESA BINUANG KAMPUNG CEREME • 2027',
        },
        {
          name: 'narrativeLead',
          label: 'Kalimat Pembuka Cerita',
          type: 'textarea',
          defaultValue:
            'Di tepian Desa Binuang Kampung Cereme, ombak datang dan pergi—tetapi perubahan baik seharusnya tinggal.',
        },
        {
          name: 'scrollCueLabel',
          label: 'Label Scroll Cue',
          type: 'text',
          defaultValue: 'Mulai Cerita',
        },
        {
          name: 'heroPhotos',
          label: 'Foto Editorial Hero (Maksimal 3)',
          type: 'array',
          maxRows: 3,
          fields: [
            {
              name: 'image',
              label: 'Foto',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'caption',
              label: 'Keterangan Singkat',
              type: 'text',
              required: true,
            },
            {
              name: 'alt',
              label: 'Teks Alternatif (Alt)',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'bridge',
      label: 'Babak 2 — Jembatan Konteks',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Label Bab',
          type: 'text',
          defaultValue: '01 / MENGAPA KAMI DATANG',
        },
        {
          name: 'headline',
          label: 'Tajuk Jembatan',
          type: 'text',
          defaultValue:
            'Sebuah desa pesisir yang hangat, dengan potensi yang layak dirawat bersama.',
        },
        {
          name: 'storyParagraphs',
          label: 'Paragraf Narasi (2 Paragraf)',
          type: 'array',
          maxRows: 3,
          fields: [
            {
              name: 'text',
              label: 'Isi Paragraf',
              type: 'textarea',
              required: true,
            },
          ],
        },
        {
          name: 'photos',
          label: 'Foto Suasana Desa (1–2 Foto)',
          type: 'array',
          maxRows: 2,
          fields: [
            {
              name: 'image',
              label: 'Foto',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'caption',
              label: 'Keterangan Singkat',
              type: 'text',
              required: true,
            },
            {
              name: 'alt',
              label: 'Teks Alternatif (Alt)',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'journeyIntro',
      label: 'Babak 3 — Daftar Kegiatan Beranda',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Label Kecil (Opsional)',
          type: 'text',
          defaultValue: '02 / ENAM LANGKAH KOLABORASI',
        },
        {
          name: 'headline',
          label: 'Judul Bagian',
          type: 'text',
          defaultValue:
            'Dari merawat pesisir di pagi hari, hingga merayakan kebersamaan di malam hari.',
        },
        {
          name: 'climaxEyebrow',
          label: 'Label Sorotan Utama (Opsional)',
          type: 'text',
          defaultValue: 'SOROTAN UTAMA',
        },
        {
          name: 'ctaLabel',
          label: 'Teks Tautan ke Halaman Kegiatan',
          type: 'text',
          defaultValue: 'Lihat Detail & Jadwal Seluruh Kegiatan',
        },
        {
          name: 'ctaHref',
          label: 'Tujuan Tautan Kegiatan',
          type: 'text',
          defaultValue: '/kegiatan',
        },
      ],
    },
    {
      name: 'taglineQuote',
      label: 'Babak 4 — Gema Makna',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Label Bab',
          type: 'text',
          defaultValue: '03 / GEMA MAKNA',
        },
        {
          name: 'quote',
          label: 'Kutipan Tagline',
          type: 'text',
          defaultValue: 'Beyond The Tide, Shaping Sustainable Change',
        },
        {
          name: 'reflectionNote',
          label: 'Catatan Refleksi Penutup',
          type: 'textarea',
          defaultValue:
            'Bukan tentang seberapa ramai acara yang digelar, melainkan jejak baik yang tetap tumbuh setelah kami pulang.',
        },
      ],
    },
    {
      name: 'nextChapter',
      label: 'Babak 5 — Handoff Bab Berikutnya',
      type: 'group',
      fields: [
        {
          name: 'chapterLabel',
          label: 'Label Bab',
          type: 'text',
          defaultValue: 'BAB BERIKUTNYA • 02',
        },
        {
          name: 'title',
          label: 'Judul Bab Berikutnya',
          type: 'text',
          defaultValue: 'Mengenal Desa Binuang Kampung Cereme',
        },
        {
          name: 'description',
          label: 'Deskripsi Penghubung',
          type: 'textarea',
          defaultValue:
            'Setiap langkah di atas lahir dari sejarah, alam, dan denyut warga yang sudah lama ada sebelum kami datang.',
        },
        {
          name: 'ctaLabel',
          label: 'Label Tautan',
          type: 'text',
          defaultValue: 'Baca Kisah Desa',
        },
        {
          name: 'href',
          label: 'Tautan Tujuan',
          type: 'text',
          defaultValue: '/about',
        },
      ],
    },
  ],
}
