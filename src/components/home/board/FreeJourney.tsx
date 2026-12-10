'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { cn } from '@/lib/utils'
import { ScanForm } from './ScanForm'
import { SectionHeading } from './SectionHeading'
import { SCAN_CHECKS } from './content'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://app.dpdpconsultancy.in/'

const STEPS = [
  { name: 'Scan', tool: 'Privacy Exposed', meta: 'Real time · Free' },
  { name: 'Assess', tool: 'Pitstop gap check', meta: '5 minutes · Free' },
  { name: 'Plan', tool: 'Your DPDP plan', meta: 'Instant · Free' },
  { name: 'Activate', tool: 'Consent Cockpit Free', meta: 'Free plan' },
  { name: 'Onboard', tool: 'Expert onboarding', meta: 'Free call' },
] as const

const primaryBtn =
  'inline-flex h-12 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90'

export function FreeJourney() {
  const [step, setStep] = useState(0)
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section id="free-journey" className="scroll-mt-24 border-y border-border-subtle bg-background-secondary/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Chapter 7 · Start free"
          title="Five free steps from a website scan to a working Consent Cockpit."
          intro="Each step takes minutes and hands you the next one. Your answers travel with you, so you never repeat yourself."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-sm font-semibold text-foreground">
                Step {step + 1} of 5 · {STEPS[step].name}
              </p>
              <div className="mt-3 h-1.5 rounded-full bg-muted">
                <div
                  className="h-1.5 rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Every step is free. Stop whenever you like.</p>
            </div>
            <ol className="flex flex-col gap-2" aria-label="Journey steps">
              {STEPS.map((s, i) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => setStep(i)}
                    aria-current={step === i ? 'step' : undefined}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                      step === i ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
                        step === i ? 'bg-primary text-primary-foreground' : 'border border-border text-muted-foreground',
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground">
                        {s.name} · {s.tool}
                      </span>
                      <span className="block text-xs text-muted-foreground">{s.meta}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="ledger-panel rounded-3xl border border-border bg-card p-6 sm:p-9" aria-live="polite">
            {step === 0 && (
              <div>
                <p className="text-sm font-medium text-primary">Step 1 · Privacy Exposed, real-time public scan</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  See what your website tells the world about your customers.
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                  A free DPDP compliance check of your public website, mapped to the sections of the DPDP Act, 2023. No
                  login. About 90 seconds.
                </p>
                <ScanForm buttonLabel="Scan my website" className="mt-6" />
                <p className="mt-3 text-xs text-muted-foreground">We only read pages anyone can open. Nothing to install.</p>

                <h4 className="mt-8 text-sm font-semibold text-foreground">What the scan checks, section by section</h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {SCAN_CHECKS.map((c) => (
                    <li key={c.text} className="flex items-start gap-3 rounded-xl border border-border-subtle px-4 py-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <span className="flex-1 text-foreground">{c.text}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">{c.section}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-muted-foreground">
                    Next: questions about how your business handles personal data. About 5 minutes.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
                  >
                    Continue to the Gap Assessment
                  </button>
                </div>
              </div>
            )}

            {step === 1 && (
              <StepPanel
                label="Step 2 · Pitstop gap check"
                title="Answer a few questions. See your gaps against the Act."
                body="Tell us about your organisation and the personal data you handle. You get recommendations on what to fix first, and which product helps. About 5 minutes, no login."
              >
                <button type="button" onClick={openAssessment} className={primaryBtn}>
                  Start the free assessment
                </button>
                <Link href="/privacy-pitstop" className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4">
                  About Privacy Pitstop
                </Link>
              </StepPanel>
            )}

            {step === 2 && (
              <StepPanel
                label="Step 3 · Your DPDP plan"
                title="A plan in the order your risk demands."
                body="When you finish the assessment, your plan appears straight away: your gaps, what to fix first and which product helps. You can download the report and share it with your team."
              >
                <button type="button" onClick={openAssessment} className={primaryBtn}>
                  Get my plan
                </button>
              </StepPanel>
            )}

            {step === 3 && (
              <StepPanel
                label="Step 4 · Consent Cockpit Free"
                title="Put consent live on your website, at no cost."
                body="Publish a privacy notice, collect consent by purpose, let people withdraw in one click and keep proof of every choice. No card needed."
              >
                <a href={APP_URL} className={primaryBtn}>
                  Get Consent Cockpit Free
                </a>
                <Link href="/consent-management" className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4">
                  See how it works
                </Link>
              </StepPanel>
            )}

            {step === 4 && (
              <StepPanel
                label="Step 5 · Expert onboarding"
                title="A free call with a DPDP expert."
                body="We review your scan and plan with you, set up Consent Cockpit together and agree what comes next for your systems and vendors."
              >
                <Link href="/contact" className={primaryBtn}>
                  Book a free onboarding call
                </Link>
              </StepPanel>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function StepPanel({
  label,
  title,
  body,
  children,
}: {
  label: string
  title: string
  body: string
  children: React.ReactNode
}) {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="text-sm font-medium text-primary">{label}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{body}</p>
      <div className="mt-8 flex flex-wrap items-center gap-5">{children}</div>
    </div>
  )
}
