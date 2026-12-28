import React from 'react'
import HeroStorySection from '@/components/home/HeroStorySection'
import BridgeContextSection from '@/components/home/BridgeContextSection'
import NarrativeJourneySection from '@/components/home/NarrativeJourneySection'
import TaglineReflectionSection from '@/components/home/TaglineReflectionSection'
import { getHomePageBundle } from '@/lib/renacerData'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { homePage, activities } = await getHomePageBundle()

  return (
    <>
      <HeroStorySection
        narrativeLead={homePage.hero.narrativeLead}
        scrollCueLabel={homePage.hero.scrollCueLabel}
      />

      <BridgeContextSection
        headline={homePage.bridge.headline}
        storyParagraphs={homePage.bridge.storyParagraphs}
        photos={homePage.bridge.photos}
      />

      <NarrativeJourneySection
        headline={homePage.journeyIntro.headline}
        ctaLabel={homePage.journeyIntro.ctaLabel}
        ctaHref={homePage.journeyIntro.ctaHref}
        activities={activities}
      />

      <TaglineReflectionSection
        quote={homePage.taglineQuote.quote}
        reflectionNote={homePage.taglineQuote.reflectionNote}
      />
    </>
  )
}
