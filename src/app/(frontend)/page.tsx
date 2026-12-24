import React from 'react'
import NarrativeThread from '@/components/motion/NarrativeThread'
import HeroStorySection from '@/components/home/HeroStorySection'
import BridgeContextSection from '@/components/home/BridgeContextSection'
import NarrativeJourneySection from '@/components/home/NarrativeJourneySection'
import TaglineReflectionSection from '@/components/home/TaglineReflectionSection'
import NextChapterBanner from '@/components/layout/NextChapterBanner'
import { getHomePageBundle } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { homePage, activities } = await getHomePageBundle()

  return (
    <>
      <NarrativeThread />

      {/* Babak 1: Prolog / Hero (#153B2D -> overlapping photo bleed) */}
      <HeroStorySection
        eyebrow={homePage.hero.eyebrow}
        narrativeLead={homePage.hero.narrativeLead}
        scrollCueLabel={homePage.hero.scrollCueLabel}
        photos={homePage.hero.heroPhotos}
      />

      {/* Babak 2: Jembatan Konteks (#F2E9CE) */}
      <BridgeContextSection
        eyebrow={homePage.bridge.eyebrow}
        headline={homePage.bridge.headline}
        storyParagraphs={homePage.bridge.storyParagraphs}
        photos={homePage.bridge.photos}
      />

      {/* Babak 3: Daftar Kegiatan Beranda (#F2E9CE -> Sorotan Utama #153B2D) */}
      <NarrativeJourneySection
        eyebrow={homePage.journeyIntro.eyebrow}
        headline={homePage.journeyIntro.headline}
        climaxEyebrow={homePage.journeyIntro.climaxEyebrow}
        ctaLabel={homePage.journeyIntro.ctaLabel}
        ctaHref={homePage.journeyIntro.ctaHref}
        activities={activities}
      />

      {/* Babak 4: Gema Makna (#153B2D + ScrollScrubQuote) */}
      <TaglineReflectionSection
        eyebrow={homePage.taglineQuote.eyebrow}
        quote={homePage.taglineQuote.quote}
        reflectionNote={homePage.taglineQuote.reflectionNote}
      />

      {/* Babak 5: Handoff Bab Berikutnya -> /about */}
      <NextChapterBanner id="bab-berikutnya" data={homePage.nextChapter} />
    </>
  )
}
