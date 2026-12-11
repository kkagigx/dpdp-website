import { FaqJsonLd } from '@/components/seo/FaqJsonLd'
import { BoardHero } from '@/components/home/board/BoardHero'
import { SuiteGrid } from '@/components/home/board/SuiteGrid'
import { ThePatchwork } from '@/components/home/board/ThePatchwork'
import { BoardFaq } from '@/components/home/board/BoardFaq'
import { Epilogue } from '@/components/home/board/Epilogue'
import { HOME_BOARD_FAQS } from '@/components/home/board/content'

/**
 * Homepage, kept to what a visitor needs:
 * what we build with the two free tools (Privacy Exposed scan and Start Assessment),
 * our products, why DPDP compliance matters, common questions, and contact.
 */
export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={HOME_BOARD_FAQS} />
      <BoardHero />
      <SuiteGrid />
      <ThePatchwork />
      <BoardFaq />
      <Epilogue />
    </>
  )
}
