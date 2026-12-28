import type { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'Halaman Tentang Desa (About)',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'headerEyebrow',
      label: 'Eyebrow Header',
      type: 'text',
      defaultValue: 'BAB 02 • PROFIL DESA BINAAN',
    },
    {
      name: 'headerTitle',
      label: 'Judul Halaman',
      type: 'text',
      required: true,
      defaultValue: 'Tentang Desa Binuang Kampung Cereme',
    },
    {
      name: 'headerSubtitle',
      label: 'Sub-judul Pengantar',
      type: 'textarea',
      defaultValue:
        'Mengenal lebih dekat rumah, sejarah, dan potensi masyarakat pesisir yang menjadi mitra utama perjalanan Renacer 2027.',
    },
    {
      name: 'profileTitle',
      label: 'Judul Profil Desa',
      type: 'text',
      defaultValue: 'Keseharian yang Bertumbuh Bersama Pesisir',
    },
    {
      name: 'profileNarrative',
      label: 'Narasi Profil Desa',
      type: 'textarea',
      required: true,
      defaultValue:
        'Terletak di wilayah pesisir Kabupaten Serang, Desa Binuang Kampung Cereme dikenal dengan suasana kekeluargaan yang erat. Pagi hari dimulai dari aktivitas nelayan dan pengolah hasil laut, sementara sore hari dipenuhi riuh anak-anak belajar dan warga yang saling menyapa di sepanjang jalan kampung.',
    },
    {
      name: 'profilePhoto',
      label: 'Foto Profil Desa',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'profilePhotoAlt',
      label: 'Alt Foto Profil',
      type: 'text',
      defaultValue: 'Keseharian warga Desa Binuang Kampung Cereme',
    },
    {
      name: 'villageFacts',
      label: 'Data Singkat Desa (4 Metrik Inti)',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'label',
          label: 'Label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          label: 'Nilai',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'historyTitle',
      label: 'Judul Sejarah Desa',
      type: 'text',
      defaultValue: 'Akar Sejarah & Gotong Royong',
    },
    {
      name: 'historyNarrative',
      label: 'Narasi Sejarah Desa',
      type: 'textarea',
      defaultValue:
        'Kampung Cereme tumbuh dari pemukiman warga yang hidup berdampingan dengan laut dan lahan hijau di sekitarnya. Tradisi gotong royong—mulai dari merawat jalur desa hingga menyelenggarakan perayaan warga—menjadi fondasi sosial yang menjaga ketahanan komunitas hingga hari ini.',
    },
    {
      name: 'historyPhoto',
      label: 'Foto Sejarah Desa',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'historyPhotoAlt',
      label: 'Alt Foto Sejarah',
      type: 'text',
      defaultValue: 'Suasana gotong royong warga di Kampung Cereme',
    },
    {
      name: 'potentials',
      label: 'Potensi Unggulan (Maksimal 3)',
      type: 'array',
      maxRows: 3,
      fields: [
        {
          name: 'title',
          label: 'Nama Potensi',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Deskripsi Ringkas',
          type: 'textarea',
          required: true,
        },
        {
          name: 'photo',
          label: 'Foto Potensi',
          type: 'upload',
          relationTo: 'media',
          required: false,
        },
        {
          name: 'photoAlt',
          label: 'Alt Foto',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'galleryTeaser',
      label: 'Teaser Galeri Desa (Maksimal 4)',
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'photo',
          label: 'Foto',
          type: 'upload',
          relationTo: 'media',
          required: false,
        },
        {
          name: 'caption',
          label: 'Keterangan',
          type: 'text',
          required: true,
        },
        {
          name: 'alt',
          label: 'Alt Foto',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
