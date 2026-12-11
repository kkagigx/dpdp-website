'use client'

import Link from 'next/link'
import { ClipboardList, Globe } from 'lucide-react'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { ScanForm } from './ScanForm'
import { SectionHeading } from './SectionHeading'
import { SCAN_CHECKS } from './content'

/** The two free ways to start: the Privacy Exposed scan and the Start Assessment questionnaire. */
export function TryFree() {
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section id="try-free" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Try it free"
          title="See where you stand in a few minutes."
          intro="Two free tools. No login, no card, nothing to install."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="ledger-panel flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Globe className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="text-xl font-semibold text-foreground">Privacy Exposed: scan your website</h3>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              See what your public website reveals about your customers, checked section by section against the DPDP
              Act. About 90 seconds.
            </p>
            <ScanForm buttonLabel="Scan my website" className="mt-6" />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {SCAN_CHECKS.map((c) => (
                <li key={c.text} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="text-foreground">{c.text}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{c.section}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ClipboardList className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="text-xl font-semibold text-foreground">Start Assessment</h3>
            </div>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
              Answer ten questions about your company and the personal data you handle. You get your gaps, what to fix
              first and which product helps, in a report you can share.
            </p>
            <button
              type="button"
              onClick={openAssessment}
              className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start the free assessment
            </button>
            <Link href="/privacy-pitstop" className="mt-4 text-center text-sm text-muted-foreground hover:text-foreground">
              Want a deeper review? See Privacy Pitstop
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
