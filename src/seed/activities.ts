import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const repoRoot = path.resolve(__dirname, '../..')

export interface SeedActivityInput {
  title: string
  category: string
  narrativeHook: string
  status: 'upcoming' | 'completed'
  date: string
  location: string
  targetAudience: string
  shortDescription: string
  fullDescription: string
  photoFile: string
  photoAlt: string
  isFeaturedOnHome: boolean
  isClimax: boolean
  order: number
}

export const SEED_ACTIVITIES: SeedActivityInput[] = [
  {
    title: 'Kerja Bakti',
    category: 'Lingkungan',
    narrativeHook:
      'Merawat ruang hidup dimulai dari langkah bersama membersihkan jalur dan lingkungan kampung.',
    status: 'upcoming',
    date: 'Juli 2027',
    location: 'Lingkungan Desa Binuang Kampung Cereme',
    targetAudience: 'Warga desa, karang taruna, dan seluruh peserta Renacer 2027',
    shortDescription:
      'Aksi gotong royong mahasiswa FTI Untar bersama warga membersihkan jalan desa, saluran air, dan fasilitas umum.',
    fullDescription:
      'Kerja Bakti mempertemukan mahasiswa dan warga Desa Binuang Kampung Cereme dalam semangat gotong royong untuk membersihkan jalur permukiman, merapikan fasilitas umum, serta menjaga kebersihan lingkungan sekitar desa.',
    photoFile: 'public/assets/images/stills/gotong-royong.jpg',
    photoAlt: 'Gotong royong kerja bakti mahasiswa dan warga Desa Binuang Kampung Cereme',
    isFeaturedOnHome: true,
    isClimax: false,
    order: 1,
  },
  {
    title: 'Sosialisasi',
    category: 'Edukasi',
    narrativeHook:
      'Berbagi pengetahuan secara hangat agar gagasan baik dapat terus dilanjutkan warga sehari-hari.',
    status: 'upcoming',
    date: 'Juli 2027',
    location: 'Balai Desa Binuang Kampung Cereme',
    targetAudience: 'Anak-anak, pemuda, dan masyarakat Desa Binuang Kampung Cereme',
    shortDescription:
      'Sesi edukasi dan diskusi interaktif bersama warga serta anak-anak desa seputar literasi, lingkungan, dan pengembangan diri.',
    fullDescription:
      'Program Sosialisasi menghadirkan ruang belajar dan dialog terbuka bersama masyarakat Desa Binuang Kampung Cereme—mulai dari pendampingan belajar kreatif untuk anak-anak hingga penyuluhan praktis yang relevan dengan kebutuhan sehari-hari warga.',
    photoFile: 'public/assets/images/stills/sosialisasi-anak.jpg',
    photoAlt: 'Antusiasme peserta dalam kegiatan Sosialisasi di Desa Binuang Kampung Cereme',
    isFeaturedOnHome: true,
    isClimax: false,
    order: 2,
  },
  {
    title: 'Pengecekan Kesehatan',
    category: 'Kesehatan',
    narrativeHook:
      'Keluarga yang sehat adalah pondasi utama bagi desa yang kuat dan produktif.',
    status: 'upcoming',
    date: 'Juli 2027',
    location: 'Posyandu & Balai Kampung Cereme',
    targetAudience: 'Seluruh warga, orang tua, dan lansia Desa Binuang Kampung Cereme',
    shortDescription:
      'Layanan pemeriksaan kesehatan dasar dan konsultasi kebiasaan hidup bersih serta sehat bagi warga desa.',
    fullDescription:
      'Pengecekan Kesehatan memberikan akses pemeriksaan dasar seperti tekanan darah, konsultasi ringan, serta edukasi pola hidup bersih dan sehat bersama kader setempat agar warga lebih mudah memantau kondisi kesehatannya.',
    photoFile: 'public/assets/images/stills/penyuluhan-sehat.jpg',
    photoAlt: 'Warga Desa Binuang Kampung Cereme mengikuti sesi Pengecekan Kesehatan',
    isFeaturedOnHome: true,
    isClimax: false,
    order: 3,
  },
  {
    title: 'Peresmian Infrastruktur',
    category: 'Infrastruktur',
    narrativeHook:
      'Meninggalkan fasilitas nyata yang tetap bermanfaat bagi keseharian warga setelah program usai.',
    status: 'upcoming',
    date: 'Juli 2027',
    location: 'Area Fasilitas Umum Desa Binuang Kampung Cereme',
    targetAudience: 'Perangkat desa, tokoh masyarakat, dan seluruh warga Kampung Cereme',
    shortDescription:
      'Serah terima dan peresmian fasilitas pendukung desa hasil kolaborasi mahasiswa FTI Untar bersama masyarakat.',
    fullDescription:
      'Peresmian Infrastruktur menjadi momen penyerahan fasilitas fisik yang dibangun dan diperbaiki bersama warga selama program Desa Binaan 2027 berlangsung, sehingga manfaatnya dapat langsung dirasakan dalam jangka panjang.',
    photoFile: 'public/assets/images/stills/bersih-pantai.jpg',
    photoAlt: 'Lingkungan fasilitas desa pada rangkaian Peresmian Infrastruktur',
    isFeaturedOnHome: true,
    isClimax: false,
    order: 4,
  },
  {
    title: 'Malam Festival',
    category: 'Budaya',
    narrativeHook:
      'Seluruh kerja bersama ditutup dengan panggung syukur dan kebersamaan di bawah langit malam desa.',
    status: 'upcoming',
    date: 'Juli 2027',
    location: 'Lapangan Utama Desa Binuang',
    targetAudience: 'Seluruh warga Desa Binuang Kampung Cereme dan civitas FTI Untar',
    shortDescription:
      'Perayaan kebersamaan warga dan mahasiswa melalui pentas seni lokal, penampilan anak desa, dan silaturahmi terbuka.',
    fullDescription:
      'Malam Festival menjadi puncak kehangatan antara masyarakat Desa Binuang Kampung Cereme dan mahasiswa FTI Untar—menghadirkan pertunjukan seni daerah, karya anak-anak desa, serta ruang perayaan bersama untuk menutup rangkaian kegiatan.',
    photoFile: 'public/assets/images/stills/malam-festival.jpg',
    photoAlt: 'Suasana hangat warga dan mahasiswa dalam acara Malam Festival',
    isFeaturedOnHome: true,
    isClimax: true,
    order: 5,
  },
]

async function findOrUploadMedia(payload: Payload, relativePath: string, alt: string) {
  const absolutePath = path.resolve(repoRoot, relativePath)
  if (!fs.existsSync(absolutePath)) return undefined

  const existing = await payload.find({
    collection: 'media-kegiatan',
    where: { alt: { equals: alt } },
    limit: 1,
  })

  if (existing.docs.length > 0) {
    return existing.docs[0].id
  }

  const uploaded = await payload.create({
    collection: 'media-kegiatan',
    data: { alt },
    filePath: absolutePath,
  })

  return uploaded.id
}

export async function seedActivities(payload: Payload) {
  console.log('Menjalankan seed 5 kegiatan Renacer 2027...')

  for (const activity of SEED_ACTIVITIES) {
    const existing = await payload.find({
      collection: 'activities',
      where: { title: { equals: activity.title } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      console.log(`  [skip] Kegiatan "${activity.title}" sudah tersedia.`)
      continue
    }

    const mediaId = await findOrUploadMedia(payload, activity.photoFile, activity.photoAlt)

    await payload.create({
      collection: 'activities',
      data: {
        title: activity.title,
        category: activity.category,
        narrativeHook: activity.narrativeHook,
        status: activity.status,
        date: activity.date,
        location: activity.location,
        targetAudience: activity.targetAudience,
        shortDescription: activity.shortDescription,
        fullDescription: activity.fullDescription,
        ...(mediaId ? { photo: mediaId } : {}),
        isFeaturedOnHome: activity.isFeaturedOnHome,
        isClimax: activity.isClimax,
        order: activity.order,
      },
    })

    console.log(`  [ok] Kegiatan #${activity.order} "${activity.title}" berhasil dibuat.`)
  }
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)

if (isDirectRun) {
  getPayload({ config })
    .then(async (payload) => {
      await seedActivities(payload)
      console.log('Seed kegiatan selesai.')
      process.exit(0)
    })
    .catch((error) => {
      console.error('Gagal menjalankan seed kegiatan:', error)
      process.exit(1)
    })
}
