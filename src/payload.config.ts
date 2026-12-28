import { Settings } from './globals/config'
import { HomePage } from './globals/HomePage'
import { AboutPage } from './globals/AboutPage'
import { SiteFooter } from './globals/SiteFooter'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { MediaKegiatan } from './collections/MediaKegiatan'
import { MediaDokumentasi } from './collections/MediaDokumentasi'
import { Activities } from './collections/Activities'
import { Documentation } from './collections/Documentation'
import { NavbarLiquid } from './collections/components/global/NavbarLiquid'
import { FooterGlobal } from './collections/components/global/FooterGlobal'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const iconUrl = 'http://localhost:3000/api/media/file/Logo-light.png'
const openGraphUrl = 'http://localhost:3000/api/media/file/Logo-light-text-1.png'

const mediaStorageMode = (process.env.MEDIA_STORAGE || 'local').toLowerCase()
const isCloudflareStorage = mediaStorageMode === 'cloudflare' || mediaStorageMode === 'r2'
const r2PublicUrl = process.env.R2_PUBLIC_URL?.replace(/\/$/, '')

const buildS3CollectionOption = (prefix?: string) => ({
  ...(prefix ? { prefix } : {}),
  ...(r2PublicUrl
    ? {
        disablePayloadAccessControl: true as const,
        generateFileURL: ({
          filename: fileName,
          prefix: docPrefix,
        }: {
          filename: string
          prefix?: string
        }) => {
          const activePrefix = (docPrefix || prefix || '').replace(/^\/|\/$/g, '')
          const encodedName = encodeURIComponent(fileName)
          return activePrefix
            ? `${r2PublicUrl}/${activePrefix}/${encodedName}`
            : `${r2PublicUrl}/${encodedName}`
        },
      }
    : {}),
})

export default buildConfig({
  admin: {
    components: {
      graphics: {
        Logo: '/graphics/Logo/index.tsx#Logos',
        Icon: '/graphics/Icon/index.tsx#Icons',
      },
    },
    meta: {
      title: 'Admin Panel',
      titleSuffix: '- Kaming',
      openGraph: {
        description: 'CMS White Labeled by Kaming',
        siteName: 'Kaming CMS',
        images: [
          {
            url: openGraphUrl,
          },
        ],
      },
      icons: [
        {
          fetchPriority: 'high',
          sizes: '32x32',
          type: 'image/png',
          rel: 'icon',
          url: iconUrl,
        },
      ],
    },
    livePreview: {
      url: 'http://localhost:3000',
      collections: ['activities'],
    },
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    MediaKegiatan,
    MediaDokumentasi,
    Activities,
    Documentation,
    NavbarLiquid,
    FooterGlobal,
  ],
  globals: [Settings, HomePage, AboutPage, SiteFooter],

  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URL || '',
  }),
  sharp,
  plugins: [
    ...(isCloudflareStorage
      ? [
          s3Storage({
            collections: {
              media: r2PublicUrl ? buildS3CollectionOption() : true,
              'media-kegiatan': buildS3CollectionOption('kegiatan'),
              'media-dokumentasi': buildS3CollectionOption('dokumentasi'),
            },
            bucket: process.env.R2_BUCKET || '',
            config: {
              credentials: {
                accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
              },
              region: process.env.R2_REGION || 'auto',
              endpoint: process.env.R2_ENDPOINT || '',
              forcePathStyle: true,
            },
          }),
        ]
      : []),
  ],
})
