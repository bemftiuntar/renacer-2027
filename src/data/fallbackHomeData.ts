export type ActivityCategory = string

export type ActivityStatus = 'upcoming' | 'completed'

export type DocumentationDisplayStyle = 'portrait' | 'landscape' | 'square' | 'wide'

export interface ActivityItem {
  id: string
  title: string
  category: ActivityCategory
  narrativeHook?: string
  status: ActivityStatus
  date: string
  location: string
  targetAudience: string
  shortDescription: string
  fullDescription: string
  photoUrl?: string | null
  photoAlt?: string
  isFeaturedOnHome: boolean
  isClimax: boolean
  order: number
}

export interface EditorialPhoto {
  id: string
  imageUrl: string | null
  caption: string
  alt: string
}

export interface NextChapterData {
  chapterLabel: string
  title: string
  description: string
  ctaLabel: string
  href: string
}

export interface HomePageData {
  hero: {
    eyebrow: string
    narrativeLead: string
    scrollCueLabel: string
    heroPhotos: EditorialPhoto[]
  }
  bridge: {
    eyebrow: string
    headline: string
    storyParagraphs: string[]
    photos: EditorialPhoto[]
  }
  journeyIntro: {
    eyebrow: string
    headline: string
    climaxEyebrow: string
    ctaLabel: string
    ctaHref: string
  }
  taglineQuote: {
    eyebrow: string
    quote: string
    reflectionNote: string
  }
  nextChapter: NextChapterData
}

export interface VillageFact {
  id: string
  label: string
  value: string
}

export interface VillagePotential {
  id: string
  title: string
  description: string
  photoUrl: string | null
  photoAlt: string
}

export interface AboutPageData {
  headerEyebrow: string
  headerTitle: string
  headerSubtitle: string
  profileTitle: string
  profileNarrative: string
  profilePhotoUrl: string | null
  profilePhotoAlt: string
  villageFacts: VillageFact[]
  historyTitle: string
  historyNarrative: string
  historyPhotoUrl: string | null
  historyPhotoAlt: string
  potentials: VillagePotential[]
  galleryTeaser: EditorialPhoto[]
}

export interface DocumentationItem {
  id: string
  photoUrl: string | null
  photoAlt: string
  caption: string
  takenDate: string
  displayStyle: DocumentationDisplayStyle
  activityTitle?: string
  activityCategory?: ActivityCategory
  order: number
}

export interface SiteFooterData {
  programDescription: string
  address: string
  phone: string
  email: string
  operationalHours: string
  copyrightText: string
}

export const FALLBACK_ACTIVITIES: ActivityItem[] = []

export const FALLBACK_HOME_PAGE: HomePageData = {
  hero: {
    eyebrow: 'DESA BINUANG KAMPUNG CEREME • 2027',
    narrativeLead:
      'Di tepian Desa Binuang Kampung Cereme, ombak datang dan pergi—tetapi perubahan baik seharusnya tinggal.',
    scrollCueLabel: 'Mulai Cerita',
    heroPhotos: [
      {
        id: 'hero-1',
        imageUrl: '/assets/images/stills/kebersamaan-warga.jpg',
        caption: 'Wajah hangat generasi muda Kampung Cereme',
        alt: 'Mahasiswa FTI Untar bersama anak-anak Desa Binuang Kampung Cereme',
      },
      {
        id: 'hero-2',
        imageUrl: '/assets/images/stills/bersih-pantai.jpg',
        caption: 'Langkah gotong royong di pagi desa',
        alt: 'Warga dan mahasiswa berjalan bersama membersihkan lingkungan desa',
      },
      {
        id: 'hero-3',
        imageUrl: '/assets/images/stills/momen-festival.jpg',
        caption: 'Senyum kebersamaan di malam desa',
        alt: 'Anak-anak desa melambaikan tangan penuh keceriaan pada malam festival',
      },
    ],
  },
  bridge: {
    eyebrow: '01 / MENGAPA KAMI DATANG',
    headline: 'Sebuah desa pesisir yang hangat, dengan potensi yang layak dirawat bersama.',
    storyParagraphs: [
      'Desa Binuang Kampung Cereme menyimpan ritme hidup yang tenang: warga yang saling menjaga, hasil laut yang melimpah, dan anak-anak dengan rasa ingin tahu yang besar. Sebelum membawa gagasan apa pun, kami datang untuk duduk bersama dan mendengarkan cerita mereka.',
      'Dari percakapan itu lahir enam langkah kolaborasi—menjaga kebersihan pesisir dan pengelolaan sampah, merawat kesehatan keluarga, membuka ruang belajar kreatif bagi anak, hingga mendampingi pelaku UMKM desa menembus kanal digital.',
    ],
    photos: [
      {
        id: 'bridge-1',
        imageUrl: '/assets/images/stills/bersih-pantai.jpg',
        caption: 'Keseharian warga di lorong Kampung Cereme',
        alt: 'Suasana keseharian warga Desa Binuang Kampung Cereme',
      },
      {
        id: 'bridge-2',
        imageUrl: '/assets/images/stills/belajar-anak.jpg',
        caption: 'Dialog hangat bersama anak-anak desa',
        alt: 'Mahasiswa mendampingi anak-anak desa dalam sesi belajar bersama',
      },
    ],
  },
  journeyIntro: {
    eyebrow: '02 / ENAM LANGKAH KOLABORASI',
    headline: 'Dari merawat pesisir di pagi hari, hingga merayakan kebersamaan di malam hari.',
    climaxEyebrow: 'SOROTAN UTAMA',
    ctaLabel: 'Lihat Detail & Jadwal Seluruh Kegiatan',
    ctaHref: '/kegiatan',
  },
  taglineQuote: {
    eyebrow: '03 / GEMA MAKNA',
    quote: 'Beyond The Tide, Shaping Sustainable Change',
    reflectionNote:
      'Bukan tentang seberapa ramai acara yang digelar, melainkan jejak baik yang tetap tumbuh setelah kami pulang.',
  },
  nextChapter: {
    chapterLabel: 'BAB BERIKUTNYA • 02',
    title: 'Mengenal Desa Binuang Kampung Cereme',
    description:
      'Setiap langkah di atas lahir dari sejarah, alam, dan denyut warga yang sudah lama ada sebelum kami datang.',
    ctaLabel: 'Baca Kisah Desa',
    href: '/about',
  },
}

export const FALLBACK_ABOUT_PAGE: AboutPageData = {
  headerEyebrow: 'BAB 02 • PROFIL DESA BINAAN',
  headerTitle: 'Tentang Desa Binuang Kampung Cereme',
  headerSubtitle:
    'Mengenal lebih dekat rumah, sejarah, dan potensi masyarakat pesisir yang menjadi mitra utama perjalanan Renacer 2027.',
  profileTitle: 'Keseharian yang Bertumbuh Bersama Pesisir',
  profileNarrative:
    'Terletak di kawasan pesisir Kabupaten Serang, Desa Binuang Kampung Cereme dikenal dengan suasana kekeluargaan yang erat. Pagi hari dimulai dari langkah nelayan dan pengolah hasil laut, sementara sore hari dipenuhi riuh anak-anak belajar serta warga yang saling menyapa di sepanjang jalan kampung.',
  profilePhotoUrl: '/assets/images/stills/kebersamaan-warga.jpg',
  profilePhotoAlt: 'Warga dan anak-anak Desa Binuang Kampung Cereme bersama mahasiswa',
  villageFacts: [
    { id: 'fact-lokasi', label: 'Lokasi', value: 'Desa Binuang, Kampung Cereme, Kab. Serang' },
    { id: 'fact-penduduk', label: 'Jumlah Penduduk', value: '± 4.200 jiwa (data sementara CMS)' },
    { id: 'fact-luas', label: 'Luas Wilayah', value: '± 3,4 km² kawasan pesisir & permukiman' },
    { id: 'fact-pencaharian', label: 'Mata Pencaharian', value: 'Nelayan, pengolah hasil laut & UMKM' },
  ],
  historyTitle: 'Akar Sejarah & Tradisi Gotong Royong',
  historyNarrative:
    'Kampung Cereme tumbuh dari pemukiman warga yang hidup berdampingan dengan laut dan lahan hijau di sekitarnya. Tradisi gotong royong—mulai dari merawat jalur desa, membersihkan lingkungan, hingga menyelenggarakan perayaan bersama—menjadi fondasi sosial yang menjaga ketahanan komunitas hingga hari ini.',
  historyPhotoUrl: '/assets/images/stills/gotong-royong.jpg',
  historyPhotoAlt: 'Gotong royong warga dan mahasiswa merawat kebersihan Kampung Cereme',
  potentials: [
    {
      id: 'potential-laut',
      title: 'Hasil Laut',
      description:
        'Tangkapan pesisir dan olahan hasil laut keluarga menjadi sumber ekonomi utama yang terus dijaga kualitasnya.',
      photoUrl: '/assets/images/stills/bersih-pantai.jpg',
      photoAlt: 'Aktivitas masyarakat pesisir Desa Binuang',
    },
    {
      id: 'potential-wisata',
      title: 'Wisata Alam',
      description:
        'Lanskap pesisir, pepohonan teduh, dan suasana desa yang tenang menyimpan potensi wisata edukatif berbasis komunitas.',
      photoUrl: '/assets/images/Gemini_Generated_Image_047f9a3203bbd677.webp',
      photoAlt: 'Ilustrasi lanskap alam pagi Desa Binuang Kampung Cereme',
    },
    {
      id: 'potential-umkm',
      title: 'UMKM Lokal',
      description:
        'Usaha rumahan dan kerajinan warga terus berkembang dengan pendampingan pengemasan dan pemasaran digital.',
      photoUrl: '/assets/images/stills/pelatihan-umkm.jpg',
      photoAlt: 'Pelaku UMKM lokal berdiskusi dalam sesi pendampingan',
    },
  ],
  galleryTeaser: [
    {
      id: 'teaser-1',
      imageUrl: '/assets/images/stills/sosialisasi-anak.jpg',
      caption: 'Antusiasme belajar anak-anak desa',
      alt: 'Anak-anak mengangkat tangan dalam sesi belajar',
    },
    {
      id: 'teaser-2',
      imageUrl: '/assets/images/stills/penyuluhan-sehat.jpg',
      caption: 'Keluarga warga menyimak sesi kesehatan',
      alt: 'Ibu-ibu warga desa menghadiri penyuluhan kesehatan',
    },
    {
      id: 'teaser-3',
      imageUrl: '/assets/images/stills/sosialisasi-sampah.jpg',
      caption: 'Kerja bakti menjaga lingkungan kampung',
      alt: 'Warga dan mahasiswa memilah sampah bersama',
    },
    {
      id: 'teaser-4',
      imageUrl: '/assets/images/stills/malam-festival.jpg',
      caption: 'Kehangatan warga di Malam Festival',
      alt: 'Suasana hangat Malam Festival Desa Binuang',
    },
  ],
}

export const FALLBACK_DOCUMENTATION: DocumentationItem[] = [
  {
    id: 'doc-1',
    photoUrl: '/assets/images/stills/kebersamaan-warga.jpg',
    photoAlt: 'Mahasiswa FTI Untar berfoto bersama anak-anak Desa Binuang Kampung Cereme',
    caption: 'Senyum kebersamaan mahasiswa dan anak-anak Kampung Cereme setelah sesi perkenalan',
    takenDate: 'Juli 2027',
    displayStyle: 'portrait',
    activityTitle: 'Sosialisasi Anak',
    activityCategory: 'Edukasi',
    order: 1,
  },
  {
    id: 'doc-2',
    photoUrl: '/assets/images/stills/gotong-royong.jpg',
    photoAlt: 'Gotong royong warga dan mahasiswa menyapu dan mengumpulkan sampah',
    caption: 'Langkah pagi membersihkan jalur kampung bersama ibu-ibu dan pemuda desa',
    takenDate: 'Juli 2027',
    displayStyle: 'wide',
    activityTitle: 'Penghijauan dan Bersih Pantai',
    activityCategory: 'Lingkungan',
    order: 2,
  },
  {
    id: 'doc-3',
    photoUrl: '/assets/images/stills/belajar-anak.jpg',
    photoAlt: 'Mahasiswa mendampingi anak-anak dalam kelas kreatif',
    caption: 'Suasana kelas kreatif bersama adik-adik sekolah dasar di balai desa',
    takenDate: 'Juli 2027',
    displayStyle: 'square',
    activityTitle: 'Sosialisasi Anak',
    activityCategory: 'Edukasi',
    order: 3,
  },
  {
    id: 'doc-4',
    photoUrl: '/assets/images/stills/pelatihan-umkm.jpg',
    photoAlt: 'Pendampingan pelaku UMKM lokal di meja lokakarya',
    caption: 'Diskusi langsung bersama pelaku UMKM mengenai katalog dan pengemasan produk',
    takenDate: 'Juli 2027',
    displayStyle: 'landscape',
    activityTitle: 'Pelatihan Digital UMKM',
    activityCategory: 'Digital',
    order: 4,
  },
  {
    id: 'doc-5',
    photoUrl: '/assets/images/stills/momen-festival.jpg',
    photoAlt: 'Anak-anak melambaikan tangan dengan gembira di malam festival',
    caption: 'Keceriaan anak-anak Kampung Cereme menyambut panggung Malam Festival',
    takenDate: 'Juli 2027',
    displayStyle: 'portrait',
    activityTitle: 'Malam Festival',
    activityCategory: 'Budaya',
    order: 5,
  },
  {
    id: 'doc-6',
    photoUrl: '/assets/images/stills/penyuluhan-sehat.jpg',
    photoAlt: 'Para ibu dan balita mengikuti sesi penyuluhan hidup sehat',
    caption: 'Kehadiran hangat keluarga desa pada sesi penyuluhan perilaku hidup bersih dan sehat',
    takenDate: 'Juli 2027',
    displayStyle: 'landscape',
    activityTitle: 'Penyuluhan Hidup Sehat',
    activityCategory: 'Kesehatan',
    order: 6,
  },
  {
    id: 'doc-7',
    photoUrl: '/assets/images/stills/sosialisasi-sampah.jpg',
    photoAlt: 'Pemuda dan mahasiswa mengumpulkan kantong sampah terpilah',
    caption: 'Praktik langsung pemilahan sampah organik dan anorganik di halaman warga',
    takenDate: 'Juli 2027',
    displayStyle: 'square',
    activityTitle: 'Sosialisasi Sampah',
    activityCategory: 'Lingkungan',
    order: 7,
  },
  {
    id: 'doc-8',
    photoUrl: '/assets/images/stills/malam-festival.jpg',
    photoAlt: 'Keramaian hangat warga Desa Binuang saat Malam Festival',
    caption: 'Seluruh warga berkumpul merayakan kebersamaan di penutupan rangkaian Desa Binaan',
    takenDate: 'Juli 2027',
    displayStyle: 'wide',
    activityTitle: 'Malam Festival',
    activityCategory: 'Budaya',
    order: 8,
  },
]

export const FALLBACK_SITE_FOOTER: SiteFooterData = {
  programDescription:
    'Program pengabdian masyarakat mahasiswa Fakultas Teknologi Informasi Universitas Tarumanagara bersama warga Desa Binuang Kampung Cereme untuk mendorong pendidikan, kelestarian pesisir, dan kemandirian ekonomi lokal.',
  address: 'Desa Binuang, Kampung Cereme, Kabupaten Serang, Banten',
  phone: '(021) 5695-8744 — Sekretariat FTI Untar',
  email: 'renacer.desbin@fti.untar.ac.id',
  operationalHours: 'Senin – Jumat, 08.00 – 16.00 WIB',
  copyrightText: '© 2027 Renacer – Desa Binaan FTI Untar. Seluruh hak cipta dilindungi.',
}
