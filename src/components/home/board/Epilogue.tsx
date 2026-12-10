'use client'

import Link from 'next/link'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { ScanForm } from './ScanForm'

/** Epilogue: back to the boardroom, with a different ending. */
export function Epilogue() {
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.18),transparent_60%)] px-6 py-14 text-center sm:px-12 md:py-20">
          <p className="text-sm font-medium text-amber-300">Epilogue · 14 March 2030, 9:00 am</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
            The board asks for proof. This time, the answer is a report.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            That ending starts today. Scan your website in 90 seconds, answer a few questions, and get a plan you can
            take to your board.
          </p>
          <div className="mx-auto mt-9 flex max-w-xl justify-center">
            <ScanForm className="mx-auto" />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm">
            <button
              type="button"
              onClick={openAssessment}
              className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
            >
              Start the free assessment
            </button>
            <Link href="/contact" className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary">
              Talk to a DPDP expert
            </Link>
          </div>
          <p className="mt-10 text-sm text-muted-foreground">
            DPDP Consultancy Pvt. Ltd. · Chennai, India ·{' '}
            <a href="mailto:operations@dpdpconsultancy.in" className="text-foreground hover:text-primary">
              operations@dpdpconsultancy.in
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
