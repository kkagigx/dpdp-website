import { FaqJsonLd } from '@/components/seo/FaqJsonLd'
import { StoryNav } from '@/components/home/board/StoryNav'
import { BoardHero } from '@/components/home/board/BoardHero'
import { WhoWeHelp } from '@/components/home/board/WhoWeHelp'
import { ThePatchwork } from '@/components/home/board/ThePatchwork'
import { TwoCompanies } from '@/components/home/board/TwoCompanies'
import { WhyWeExist } from '@/components/home/board/WhyWeExist'
import { IndustryTabs } from '@/components/home/board/IndustryTabs'
import { SuiteGrid } from '@/components/home/board/SuiteGrid'
import { CockpitFree } from '@/components/home/board/CockpitFree'
import { ProofSection } from '@/components/home/board/ProofSection'
import { HowWeWork } from '@/components/home/board/HowWeWork'
import { FreeJourney } from '@/components/home/board/FreeJourney'
import { ConsentManagerSection } from '@/components/home/board/ConsentManagerSection'
import { BoardFaq } from '@/components/home/board/BoardFaq'
import { Epilogue } from '@/components/home/board/Epilogue'
import { HOME_BOARD_FAQS } from '@/components/home/board/content'

/**
 * The homepage tells one story, in chapters:
 * the night the notice arrives, who we help, the problem, why we exist,
 * your industry, our products, how we work, how to start free, the Consent Manager window,
 * answers, and an epilogue with a better ending.
 */
export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={HOME_BOARD_FAQS} />
      <StoryNav />
      <BoardHero />
      <WhoWeHelp />
      <ThePatchwork />
      <TwoCompanies />
      <WhyWeExist />
      <IndustryTabs />
      <SuiteGrid />
      <CockpitFree />
      <ProofSection />
      <HowWeWork />
      <FreeJourney />
      <ConsentManagerSection />
      <BoardFaq />
      <Epilogue />
    </>
  )
}
