'use client'

import Link from 'next/link'
import { Check, Mail, MapPin } from 'lucide-react'
import { useQuestionnaireStore } from '@/store/questionnaireStore'

const CALL_GETS = [
  'We look at your website and how you collect personal data today.',
  'You hear your three biggest DPDP gaps, in plain words.',
  'You leave with a first plan. No cost, no obligation.',
]

/** The last chapter: contact. One clear action, with the free tools as a lighter option. */
export function Epilogue() {
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.18),transparent_60%)] p-7 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div>
              <p className="text-sm font-medium text-primary">Contact us</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
                When your board asks for proof, have the answer ready.
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Book a free 30-minute call with a DPDP expert. Bring your questions, or just your website address.
              </p>
              <ul className="mt-7 space-y-3">
                {CALL_GETS.map((g) => (
                  <li key={g} className="flex items-start gap-3 text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <Link
                href="/contact"
                className="flex h-14 w-full items-center justify-center rounded-xl bg-primary text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Book a free call
              </Link>
              <div className="mt-6 space-y-4 text-sm">
                <a href="mailto:operations@dpdpconsultancy.in" className="flex items-center gap-3 text-foreground hover:text-primary">
                  <Mail className="h-5 w-5 text-primary" aria-hidden />
                  operations@dpdpconsultancy.in
                </a>
                <p className="flex items-center gap-3 text-foreground">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden />
                  DPDP Consultancy Pvt. Ltd., Chennai, India
                </p>
              </div>
              <div className="mt-6 border-t border-border-subtle pt-6">
                <p className="text-sm text-muted-foreground">Prefer to look first?</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link href="/privacy-exposed" className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary">
                    Scan my website free
                  </Link>
                  <button
                    type="button"
                    onClick={openAssessment}
                    className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
                  >
                    Start the free assessment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
