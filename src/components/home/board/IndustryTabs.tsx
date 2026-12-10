'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { INDUSTRIES } from './content'

/** Chapter 4: what DPDP means for each industry, in plain words (data held, biggest risk, first step). */
export function IndustryTabs() {
  const [id, setId] = useState(INDUSTRIES[0].id)
  const ind = INDUSTRIES.find((i) => i.id === id) ?? INDUSTRIES[0]
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section id="industries" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Chapter 4 · Your industry in India"
          title="What DPDP means for your business."
          intro="Pick your industry. See the personal data you likely hold, the risk most likely to catch you out, and what we would do first."
        >
          <Link
            href="/solutions"
            className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
          >
            All industry solutions
          </Link>
        </SectionHeading>

        <div role="tablist" aria-label="Industries" className="mt-10 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible">
          {INDUSTRIES.map((i) => (
            <button
              key={i.id}
              role="tab"
              type="button"
              aria-selected={id === i.id}
              aria-controls="industry-panel"
              onClick={() => setId(i.id)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                id === i.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:text-foreground',
              )}
            >
              {i.name}
            </button>
          ))}
        </div>

        <div id="industry-panel" role="tabpanel" className="ledger-panel mt-4 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <p className="text-lg font-semibold text-foreground">{ind.headline}</p>

          <div className="mt-6 grid gap-4 lg:grid-cols-3" aria-live="polite">
            <div className="rounded-2xl border border-border-subtle bg-background/60 p-5">
              <p className="text-sm font-semibold text-muted-foreground">The data you hold</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ind.holds.map((h) => (
                  <li key={h} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-2xl border border-[hsl(var(--brand-red)/0.35)] bg-[hsl(var(--brand-red)/0.06)] p-5">
              <p className="text-sm font-semibold text-[hsl(var(--brand-red))]">The biggest risk</p>
              <p className="mt-2 leading-relaxed text-foreground">{ind.risk}</p>
              <p className="mt-auto pt-3 text-xs text-muted-foreground">DPDP Act, {ind.riskSection}</p>
            </div>

            <div className="flex flex-col rounded-2xl border border-primary/40 bg-primary/[0.06] p-5">
              <p className="text-sm font-semibold text-primary">What we would do first</p>
              <p className="mt-2 leading-relaxed text-foreground">{ind.firstStep}</p>
              <Link href={ind.href} className="mt-auto pt-3 text-xs font-semibold text-primary hover:underline">
                With {ind.product}
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">Not sure where you stand? Ten questions, a few minutes, free.</p>
            <button
              type="button"
              onClick={openAssessment}
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Start the free assessment for {ind.name}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
