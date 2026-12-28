import type { GlobalConfig } from 'payload'

export const SiteFooter: GlobalConfig = {
  slug: 'site-footer',
  label: 'Footer Situs',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'programDescription',
      label: 'Deskripsi Singkat Program',
      type: 'textarea',
      required: true,
      defaultValue:
        'Program pengabdian masyarakat mahasiswa Fakultas Teknologi Informasi Universitas Tarumanagara bersama warga Desa Binuang Kampung Cereme untuk mendorong pendidikan, kelestarian pesisir, dan kemandirian ekonomi lokal.',
    },
    {
      name: 'address',
      label: 'Alamat Desa',
      type: 'text',
      required: true,
      defaultValue: 'Desa Binuang, Kampung Cereme, Kabupaten Serang, Banten',
    },
    {
      name: 'phone',
      label: 'Nomor Telepon',
      type: 'text',
      required: true,
      defaultValue: '(021) 5695-8744 — Sekretariat FTI Untar',
    },
    {
      name: 'email',
      label: 'Email',
      type: 'text',
      required: true,
      defaultValue: 'renacer.desbin@fti.untar.ac.id',
    },
    {
      name: 'operationalHours',
      label: 'Jam Operasional',
      type: 'text',
      required: true,
      defaultValue: 'Senin – Jumat, 08.00 – 16.00 WIB',
    },
    {
      name: 'copyrightText',
      label: 'Teks Copyright',
      type: 'text',
      defaultValue: '© 2027 Renacer – Desa Binaan FTI Untar. Seluruh hak cipta dilindungi.',
    },
  ],
}
