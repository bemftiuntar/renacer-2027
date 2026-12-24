import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import {
  FALLBACK_ABOUT_PAGE,
  FALLBACK_ACTIVITIES,
  FALLBACK_DOCUMENTATION,
  FALLBACK_HOME_PAGE,
  FALLBACK_SITE_FOOTER,
} from '../data/fallbackHomeData'

async function seed() {
  const payload = await getPayload({ config })

  console.log('Memulai proses seed data naratif Renacer 2027...')

  // 1. Seed 6 kegiatan utama dalam urutan naratif (order 1..6)
  for (const activity of FALLBACK_ACTIVITIES) {
    const existing = await payload.find({
      collection: 'activities',
      where: { title: { equals: activity.title } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      console.log(`  [skip] Kegiatan "${activity.title}" sudah tersedia.`)
      continue
    }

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
        isFeaturedOnHome: activity.isFeaturedOnHome,
        isClimax: activity.isClimax,
        order: activity.order,
      },
    })
    console.log(`  [ok] Kegiatan #${activity.order} "${activity.title}" berhasil dibuat.`)
  }

  // 2. Seed arsip dokumentasi
  for (const doc of FALLBACK_DOCUMENTATION) {
    const existing = await payload.find({
      collection: 'documentation',
      where: { caption: { equals: doc.caption } },
      limit: 1,
    })

    if (existing.docs.length > 0) {
      console.log(`  [skip] Dokumentasi #${doc.order} sudah tersedia.`)
      continue
    }

    await payload.create({
      collection: 'documentation',
      data: {
        caption: doc.caption,
        takenDate: doc.takenDate,
        displayStyle: doc.displayStyle,
        isFeaturedOnHome: doc.order <= 4,
        order: doc.order,
      },
    })
    console.log(`  [ok] Dokumentasi #${doc.order} berhasil dibuat.`)
  }

  // 3. Seed global home-page
  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      hero: {
        eyebrow: FALLBACK_HOME_PAGE.hero.eyebrow,
        narrativeLead: FALLBACK_HOME_PAGE.hero.narrativeLead,
        scrollCueLabel: FALLBACK_HOME_PAGE.hero.scrollCueLabel,
        heroPhotos: FALLBACK_HOME_PAGE.hero.heroPhotos.map((p) => ({
          caption: p.caption,
          alt: p.alt,
        })),
      },
      bridge: {
        eyebrow: FALLBACK_HOME_PAGE.bridge.eyebrow,
        headline: FALLBACK_HOME_PAGE.bridge.headline,
        storyParagraphs: FALLBACK_HOME_PAGE.bridge.storyParagraphs.map((text) => ({ text })),
        photos: FALLBACK_HOME_PAGE.bridge.photos.map((p) => ({
          caption: p.caption,
          alt: p.alt,
        })),
      },
      journeyIntro: {
        eyebrow: FALLBACK_HOME_PAGE.journeyIntro.eyebrow,
        headline: FALLBACK_HOME_PAGE.journeyIntro.headline,
        climaxEyebrow: FALLBACK_HOME_PAGE.journeyIntro.climaxEyebrow,
        ctaLabel: FALLBACK_HOME_PAGE.journeyIntro.ctaLabel,
        ctaHref: FALLBACK_HOME_PAGE.journeyIntro.ctaHref,
      },
      taglineQuote: {
        eyebrow: FALLBACK_HOME_PAGE.taglineQuote.eyebrow,
        quote: FALLBACK_HOME_PAGE.taglineQuote.quote,
        reflectionNote: FALLBACK_HOME_PAGE.taglineQuote.reflectionNote,
      },
      nextChapter: {
        chapterLabel: FALLBACK_HOME_PAGE.nextChapter.chapterLabel,
        title: FALLBACK_HOME_PAGE.nextChapter.title,
        description: FALLBACK_HOME_PAGE.nextChapter.description,
        ctaLabel: FALLBACK_HOME_PAGE.nextChapter.ctaLabel,
        href: FALLBACK_HOME_PAGE.nextChapter.href,
      },
    },
  })
  console.log('  [ok] Global "home-page" berhasil diperbarui.')

  // 4. Seed global about-page
  await payload.updateGlobal({
    slug: 'about-page',
    data: {
      headerEyebrow: FALLBACK_ABOUT_PAGE.headerEyebrow,
      headerTitle: FALLBACK_ABOUT_PAGE.headerTitle,
      headerSubtitle: FALLBACK_ABOUT_PAGE.headerSubtitle,
      profileTitle: FALLBACK_ABOUT_PAGE.profileTitle,
      profileNarrative: FALLBACK_ABOUT_PAGE.profileNarrative,
      profilePhotoAlt: FALLBACK_ABOUT_PAGE.profilePhotoAlt,
      villageFacts: FALLBACK_ABOUT_PAGE.villageFacts.map((f) => ({
        label: f.label,
        value: f.value,
      })),
      historyTitle: FALLBACK_ABOUT_PAGE.historyTitle,
      historyNarrative: FALLBACK_ABOUT_PAGE.historyNarrative,
      historyPhotoAlt: FALLBACK_ABOUT_PAGE.historyPhotoAlt,
      potentials: FALLBACK_ABOUT_PAGE.potentials.map((p) => ({
        title: p.title,
        description: p.description,
        photoAlt: p.photoAlt,
      })),
      galleryTeaser: FALLBACK_ABOUT_PAGE.galleryTeaser.map((g) => ({
        caption: g.caption,
        alt: g.alt,
      })),
    },
  })
  console.log('  [ok] Global "about-page" berhasil diperbarui.')

  // 5. Seed global site-footer
  await payload.updateGlobal({
    slug: 'site-footer',
    data: {
      programDescription: FALLBACK_SITE_FOOTER.programDescription,
      address: FALLBACK_SITE_FOOTER.address,
      phone: FALLBACK_SITE_FOOTER.phone,
      email: FALLBACK_SITE_FOOTER.email,
      operationalHours: FALLBACK_SITE_FOOTER.operationalHours,
      copyrightText: FALLBACK_SITE_FOOTER.copyrightText,
    },
  })
  console.log('  [ok] Global "site-footer" berhasil diperbarui.')

  console.log('Seed data naratif Renacer 2027 selesai.')
  process.exit(0)
}

seed().catch((error) => {
  console.error('Gagal menjalankan seed script:', error)
  process.exit(1)
})
