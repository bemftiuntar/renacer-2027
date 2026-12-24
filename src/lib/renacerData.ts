import { getPayload } from 'payload'
import config from '@/payload.config'
import {
  FALLBACK_ABOUT_PAGE,
  FALLBACK_ACTIVITIES,
  FALLBACK_DOCUMENTATION,
  FALLBACK_HOME_PAGE,
  FALLBACK_SITE_FOOTER,
  type AboutPageData,
  type ActivityCategory,
  type ActivityItem,
  type ActivityStatus,
  type DocumentationDisplayStyle,
  type DocumentationItem,
  type EditorialPhoto,
  type HomePageData,
  type SiteFooterData,
  type VillageFact,
  type VillagePotential,
} from '@/data/fallbackHomeData'

const VALID_DISPLAY_STYLES = new Set<DocumentationDisplayStyle>([
  'portrait',
  'landscape',
  'square',
  'wide',
])

function extractMedia(field: unknown): { url: string | null; alt?: string } {
  if (field && typeof field === 'object' && 'url' in field) {
    const record = field as { url?: unknown; alt?: unknown }
    return {
      url: typeof record.url === 'string' && record.url.length > 0 ? record.url : null,
      alt: typeof record.alt === 'string' ? record.alt : undefined,
    }
  }
  return { url: null }
}

function asNonEmptyString(value: string | null | undefined, fallback: string): string {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : fallback
}

function mapActivityDoc(
  doc: {
    id?: string | number
    title?: string | null
    category?: string | null
    narrativeHook?: string | null
    status?: ActivityStatus | null
    date?: string | null
    location?: string | null
    targetAudience?: string | null
    shortDescription?: string | null
    fullDescription?: string | null
    photo?: unknown
    isFeaturedOnHome?: boolean | null
    isClimax?: boolean | null
    order?: number | null
  },
  idx: number,
): ActivityItem {
  const media = extractMedia(doc.photo)
  const category: ActivityCategory = asNonEmptyString(doc.category, '')
  const status: ActivityStatus = doc.status === 'completed' ? 'completed' : 'upcoming'

  return {
    id: String(doc.id ?? `cms-activity-${idx}`),
    title: asNonEmptyString(doc.title, ''),
    category,
    narrativeHook: typeof doc.narrativeHook === 'string' ? doc.narrativeHook.trim() : undefined,
    status,
    date: asNonEmptyString(doc.date, ''),
    location: asNonEmptyString(doc.location, ''),
    targetAudience: asNonEmptyString(doc.targetAudience, ''),
    shortDescription: asNonEmptyString(doc.shortDescription, ''),
    fullDescription: asNonEmptyString(doc.fullDescription, ''),
    photoUrl: media.url,
    photoAlt: media.alt ?? asNonEmptyString(doc.title, 'Kegiatan Renacer'),
    isFeaturedOnHome: doc.isFeaturedOnHome !== false,
    isClimax: Boolean(doc.isClimax),
    order: typeof doc.order === 'number' ? doc.order : idx + 1,
  }
}

export async function getHomePageBundle(): Promise<{
  homePage: HomePageData
  activities: ActivityItem[]
}> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const [homeGlobal, activitiesRes] = await Promise.all([
      payload.findGlobal({ slug: 'home-page', depth: 2 }),
      payload.find({
        collection: 'activities',
        where: { isFeaturedOnHome: { equals: true } },
        sort: 'order',
        limit: 50,
        depth: 2,
      }),
    ])

    const rawHeroPhotos = Array.isArray(homeGlobal?.hero?.heroPhotos)
      ? homeGlobal.hero.heroPhotos
      : []

    const heroPhotos: EditorialPhoto[] = FALLBACK_HOME_PAGE.hero.heroPhotos.map(
      (fallbackPhoto, index) => {
        const cmsPhoto = rawHeroPhotos[index]
        const media = extractMedia(cmsPhoto?.image)
        return {
          id: cmsPhoto?.id ?? fallbackPhoto.id,
          imageUrl: media.url ?? fallbackPhoto.imageUrl,
          caption: asNonEmptyString(cmsPhoto?.caption, fallbackPhoto.caption),
          alt: asNonEmptyString(cmsPhoto?.alt, media.alt ?? fallbackPhoto.alt),
        }
      },
    )

    const rawBridgeParagraphs = Array.isArray(homeGlobal?.bridge?.storyParagraphs)
      ? homeGlobal.bridge.storyParagraphs
          .map((item) => item?.text?.trim())
          .filter((t): t is string => Boolean(t && t.length > 0))
      : []

    const rawBridgePhotos = Array.isArray(homeGlobal?.bridge?.photos)
      ? homeGlobal.bridge.photos
      : []

    const bridgePhotos: EditorialPhoto[] = FALLBACK_HOME_PAGE.bridge.photos.map(
      (fallbackPhoto, index) => {
        const cmsPhoto = rawBridgePhotos[index]
        const media = extractMedia(cmsPhoto?.image)
        return {
          id: cmsPhoto?.id ?? fallbackPhoto.id,
          imageUrl: media.url ?? fallbackPhoto.imageUrl,
          caption: asNonEmptyString(cmsPhoto?.caption, fallbackPhoto.caption),
          alt: asNonEmptyString(cmsPhoto?.alt, media.alt ?? fallbackPhoto.alt),
        }
      },
    )

    const homePage: HomePageData = {
      hero: {
        eyebrow: asNonEmptyString(homeGlobal?.hero?.eyebrow, FALLBACK_HOME_PAGE.hero.eyebrow),
        narrativeLead: asNonEmptyString(
          homeGlobal?.hero?.narrativeLead,
          FALLBACK_HOME_PAGE.hero.narrativeLead,
        ),
        scrollCueLabel: asNonEmptyString(
          homeGlobal?.hero?.scrollCueLabel,
          FALLBACK_HOME_PAGE.hero.scrollCueLabel,
        ),
        heroPhotos,
      },
      bridge: {
        eyebrow: asNonEmptyString(homeGlobal?.bridge?.eyebrow, FALLBACK_HOME_PAGE.bridge.eyebrow),
        headline: asNonEmptyString(
          homeGlobal?.bridge?.headline,
          FALLBACK_HOME_PAGE.bridge.headline,
        ),
        storyParagraphs:
          rawBridgeParagraphs.length > 0
            ? rawBridgeParagraphs
            : FALLBACK_HOME_PAGE.bridge.storyParagraphs,
        photos: bridgePhotos,
      },
      journeyIntro: {
        eyebrow: asNonEmptyString(
          homeGlobal?.journeyIntro?.eyebrow,
          FALLBACK_HOME_PAGE.journeyIntro.eyebrow,
        ),
        headline: asNonEmptyString(
          homeGlobal?.journeyIntro?.headline,
          FALLBACK_HOME_PAGE.journeyIntro.headline,
        ),
        climaxEyebrow: asNonEmptyString(
          homeGlobal?.journeyIntro?.climaxEyebrow,
          FALLBACK_HOME_PAGE.journeyIntro.climaxEyebrow,
        ),
        ctaLabel: asNonEmptyString(
          homeGlobal?.journeyIntro?.ctaLabel,
          FALLBACK_HOME_PAGE.journeyIntro.ctaLabel,
        ),
        ctaHref: asNonEmptyString(
          homeGlobal?.journeyIntro?.ctaHref,
          FALLBACK_HOME_PAGE.journeyIntro.ctaHref,
        ),
      },
      taglineQuote: {
        eyebrow: asNonEmptyString(
          homeGlobal?.taglineQuote?.eyebrow,
          FALLBACK_HOME_PAGE.taglineQuote.eyebrow,
        ),
        quote: asNonEmptyString(
          homeGlobal?.taglineQuote?.quote,
          FALLBACK_HOME_PAGE.taglineQuote.quote,
        ),
        reflectionNote: asNonEmptyString(
          homeGlobal?.taglineQuote?.reflectionNote,
          FALLBACK_HOME_PAGE.taglineQuote.reflectionNote,
        ),
      },
      nextChapter: {
        chapterLabel: asNonEmptyString(
          homeGlobal?.nextChapter?.chapterLabel,
          FALLBACK_HOME_PAGE.nextChapter.chapterLabel,
        ),
        title: asNonEmptyString(
          homeGlobal?.nextChapter?.title,
          FALLBACK_HOME_PAGE.nextChapter.title,
        ),
        description: asNonEmptyString(
          homeGlobal?.nextChapter?.description,
          FALLBACK_HOME_PAGE.nextChapter.description,
        ),
        ctaLabel: asNonEmptyString(
          homeGlobal?.nextChapter?.ctaLabel,
          FALLBACK_HOME_PAGE.nextChapter.ctaLabel,
        ),
        href: asNonEmptyString(homeGlobal?.nextChapter?.href, FALLBACK_HOME_PAGE.nextChapter.href),
      },
    }

    const docs = Array.isArray(activitiesRes?.docs) ? activitiesRes.docs : []
    const activities = docs.map((doc, idx) => mapActivityDoc(doc, idx))

    return { homePage, activities }
  } catch {
    return {
      homePage: FALLBACK_HOME_PAGE,
      activities: [],
    }
  }
}

export async function getAboutPageData(): Promise<AboutPageData> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const aboutGlobal = await payload.findGlobal({ slug: 'about-page', depth: 2 })

    const profileMedia = extractMedia(aboutGlobal?.profilePhoto)
    const historyMedia = extractMedia(aboutGlobal?.historyPhoto)

    const rawFacts = Array.isArray(aboutGlobal?.villageFacts) ? aboutGlobal.villageFacts : []
    const villageFacts: VillageFact[] =
      rawFacts.length > 0
        ? rawFacts.slice(0, 4).map((item, idx) => ({
            id: item.id ?? `fact-${idx}`,
            label: asNonEmptyString(item.label, 'Info Desa'),
            value: asNonEmptyString(item.value, '-'),
          }))
        : FALLBACK_ABOUT_PAGE.villageFacts

    const rawPotentials = Array.isArray(aboutGlobal?.potentials) ? aboutGlobal.potentials : []
    const potentials: VillagePotential[] =
      rawPotentials.length > 0
        ? rawPotentials.slice(0, 3).map((item, idx) => {
            const fallback = FALLBACK_ABOUT_PAGE.potentials[idx % FALLBACK_ABOUT_PAGE.potentials.length]
            const media = extractMedia(item.photo)
            return {
              id: item.id ?? fallback.id,
              title: asNonEmptyString(item.title, fallback.title),
              description: asNonEmptyString(item.description, fallback.description),
              photoUrl: media.url ?? fallback.photoUrl,
              photoAlt: asNonEmptyString(item.photoAlt, media.alt ?? fallback.photoAlt),
            }
          })
        : FALLBACK_ABOUT_PAGE.potentials

    const rawGallery = Array.isArray(aboutGlobal?.galleryTeaser) ? aboutGlobal.galleryTeaser : []
    const galleryTeaser: EditorialPhoto[] =
      rawGallery.length > 0
        ? rawGallery.slice(0, 4).map((item, idx) => {
            const fallback =
              FALLBACK_ABOUT_PAGE.galleryTeaser[idx % FALLBACK_ABOUT_PAGE.galleryTeaser.length]
            const media = extractMedia(item.photo)
            return {
              id: item.id ?? fallback.id,
              imageUrl: media.url ?? fallback.imageUrl,
              caption: asNonEmptyString(item.caption, fallback.caption),
              alt: asNonEmptyString(item.alt, media.alt ?? fallback.alt),
            }
          })
        : FALLBACK_ABOUT_PAGE.galleryTeaser

    return {
      headerEyebrow: asNonEmptyString(aboutGlobal?.headerEyebrow, FALLBACK_ABOUT_PAGE.headerEyebrow),
      headerTitle: asNonEmptyString(aboutGlobal?.headerTitle, FALLBACK_ABOUT_PAGE.headerTitle),
      headerSubtitle: asNonEmptyString(
        aboutGlobal?.headerSubtitle,
        FALLBACK_ABOUT_PAGE.headerSubtitle,
      ),
      profileTitle: asNonEmptyString(aboutGlobal?.profileTitle, FALLBACK_ABOUT_PAGE.profileTitle),
      profileNarrative: asNonEmptyString(
        aboutGlobal?.profileNarrative,
        FALLBACK_ABOUT_PAGE.profileNarrative,
      ),
      profilePhotoUrl: profileMedia.url ?? FALLBACK_ABOUT_PAGE.profilePhotoUrl,
      profilePhotoAlt: asNonEmptyString(
        aboutGlobal?.profilePhotoAlt,
        profileMedia.alt ?? FALLBACK_ABOUT_PAGE.profilePhotoAlt,
      ),
      villageFacts,
      historyTitle: asNonEmptyString(aboutGlobal?.historyTitle, FALLBACK_ABOUT_PAGE.historyTitle),
      historyNarrative: asNonEmptyString(
        aboutGlobal?.historyNarrative,
        FALLBACK_ABOUT_PAGE.historyNarrative,
      ),
      historyPhotoUrl: historyMedia.url ?? FALLBACK_ABOUT_PAGE.historyPhotoUrl,
      historyPhotoAlt: asNonEmptyString(
        aboutGlobal?.historyPhotoAlt,
        historyMedia.alt ?? FALLBACK_ABOUT_PAGE.historyPhotoAlt,
      ),
      potentials,
      galleryTeaser,
    }
  } catch {
    return FALLBACK_ABOUT_PAGE
  }
}

export async function getAllActivities(): Promise<ActivityItem[]> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const res = await payload.find({
      collection: 'activities',
      sort: 'order',
      limit: 50,
      depth: 2,
    })

    const docs = Array.isArray(res?.docs) ? res.docs : []
    return docs.map((doc, idx) => mapActivityDoc(doc, idx))
  } catch {
    return []
  }
}

export async function getAllDocumentation(): Promise<DocumentationItem[]> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const res = await payload.find({
      collection: 'documentation',
      sort: 'order',
      limit: 60,
      depth: 2,
    })

    const docs = Array.isArray(res?.docs) ? res.docs : []
    if (docs.length === 0) return FALLBACK_DOCUMENTATION

    return docs.map((doc, idx) => {
      const fallback = FALLBACK_DOCUMENTATION[idx % FALLBACK_DOCUMENTATION.length]
      const media = extractMedia(doc.photo)
      const displayStyle: DocumentationDisplayStyle =
        doc.displayStyle && VALID_DISPLAY_STYLES.has(doc.displayStyle)
          ? doc.displayStyle
          : fallback.displayStyle

      const linkedActivity =
        doc.activity && typeof doc.activity === 'object'
          ? (doc.activity as { title?: string | null; category?: ActivityCategory | null })
          : undefined

      return {
        id: String(doc.id ?? `doc-${idx}`),
        photoUrl: media.url ?? fallback.photoUrl,
        photoAlt: media.alt ?? asNonEmptyString(doc.caption, fallback.photoAlt),
        caption: asNonEmptyString(doc.caption, fallback.caption),
        takenDate: asNonEmptyString(doc.takenDate, fallback.takenDate),
        displayStyle,
        activityTitle: linkedActivity?.title ?? fallback.activityTitle,
        activityCategory: asNonEmptyString(
          linkedActivity?.category,
          fallback.activityCategory ?? '',
        ),
        order: typeof doc.order === 'number' ? doc.order : idx + 1,
      }
    })
  } catch {
    return FALLBACK_DOCUMENTATION
  }
}

export async function getSiteFooterData(): Promise<SiteFooterData> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    const footerRaw = await payload.findGlobal({ slug: 'site-footer', depth: 1 })

    return {
      programDescription: asNonEmptyString(
        footerRaw?.programDescription,
        FALLBACK_SITE_FOOTER.programDescription,
      ),
      address: asNonEmptyString(footerRaw?.address, FALLBACK_SITE_FOOTER.address),
      phone: asNonEmptyString(footerRaw?.phone, FALLBACK_SITE_FOOTER.phone),
      email: asNonEmptyString(footerRaw?.email, FALLBACK_SITE_FOOTER.email),
      operationalHours: asNonEmptyString(
        footerRaw?.operationalHours,
        FALLBACK_SITE_FOOTER.operationalHours,
      ),
      copyrightText: asNonEmptyString(
        footerRaw?.copyrightText,
        FALLBACK_SITE_FOOTER.copyrightText,
      ),
    }
  } catch {
    return FALLBACK_SITE_FOOTER
  }
}
