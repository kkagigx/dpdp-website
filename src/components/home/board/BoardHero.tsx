'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { cn } from '@/lib/utils'
import { ScanForm } from './ScanForm'
import { SUITE } from './content'

const enter = (delay: number) => ({ animationDelay: `${delay}s` })

/** The four products a first-time visitor is most likely to start with; the full list follows in the next section. */
const HERO_PRODUCTS = ['Privacy Exposed', 'Consent Cockpit', 'Privacy Runway', 'Cloud Guardrail']

/** Hero: what we build, and the two free ways to start (Privacy Exposed scan, Start Assessment). */
export function BoardHero() {
  const openAssessment = () => useQuestionnaireStore.getState().openModal()
  const [tool, setTool] = useState<'scan' | 'assess'>('scan')

  return (
    <section className="relative overflow-hidden pb-20 pt-24 md:pb-24 md:pt-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Important notice: the first thing a visitor sees, under the navbar. */}
        <aside
          aria-label="Important: Consent Manager registration"
          className="hero-enter mb-10 flex flex-col gap-3 rounded-2xl border border-amber-400/50 bg-[linear-gradient(90deg,hsl(40_95%_55%/0.16),hsl(40_95%_55%/0.05))] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
          style={enter(0)}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-slate-950">Important</span>
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              <span className="font-semibold">Consent Manager registration is now open.</span>
              <span className="hidden sm:inline">
                {' '}
                Under the DPDP Rules, 2025, companies can apply to the Data Protection Board from 13 November 2026.
              </span>
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/consent-manager"
              className="font-semibold text-foreground underline decoration-amber-400/70 underline-offset-4 hover:decoration-amber-400"
            >
              What is a Consent Manager?
            </Link>
            <Link
              href="/consent-manager#eligibility"
              className="inline-flex h-9 items-center rounded-lg bg-amber-400 px-3.5 font-semibold sm:h-10 sm:px-4 text-slate-950 transition-colors hover:bg-amber-300"
            >
              Check if you qualify
            </Link>
          </div>
        </aside>

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-20 [&>*]:min-w-0">
          <div>
            <p className="hero-enter text-sm font-medium text-primary" style={enter(0.05)}>
              Privacy Auto Pilot for India’s DPDP Act, 2023
            </p>
            {/* Two clean lines: the subject in white, the promise in the deck's teal. */}
            <h1
              className="hero-enter mt-4 text-[clamp(2rem,3.4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground"
              style={enter(0.1)}
            >
              <span className="block">Be DPDP compliant.</span>
              <span className="relative inline-block pb-1.5">
                <span className="gradient-text">And prove it.</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[hsl(var(--gradient-start))] via-[hsl(var(--gradient-end))] to-transparent opacity-70"
                />
              </span>
            </h1>
            <p className="hero-enter mt-5 max-w-[34rem] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]" style={enter(0.18)}>
              India’s Digital Personal Data Protection (DPDP) Act sets the rules for how every company collects and uses
              personal data. We help you follow them:{' '}
              <span className="text-foreground">
                find the personal data you hold, ask for consent the right way, and keep the records that show you did.
              </span>
            </p>

            {/* Try it free: the two free tools in one place (Privacy Exposed scan and Start Assessment). */}
            <div id="try-free" className="hero-enter mt-8 max-w-[34rem] scroll-mt-24" style={enter(0.26)}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">Try it free</p>
                <div role="tablist" aria-label="Free tools" className="grid w-full grid-cols-2 rounded-full border border-border bg-card p-1 text-xs sm:inline-grid sm:w-auto">
                  {(
                    [
                      ['scan', 'Scan my website'],
                      ['assess', 'Assess my company'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      role="tab"
                      type="button"
                      aria-selected={tool === id}
                      aria-controls="try-free-panel"
                      onClick={() => setTool(id)}
                      className={cn(
                        'whitespace-nowrap rounded-full px-3 py-1.5 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                        tool === id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div id="try-free-panel" role="tabpanel" className="mt-3">
                {tool === 'scan' ? (
                  <>
                    <ScanForm />
                    <p className="mt-3 text-sm text-muted-foreground">
                      Privacy Exposed checks your notice, consent, trackers, withdrawal and grievance contact against the
                      DPDP Act. About 90 seconds, no login.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/80 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm leading-relaxed text-foreground">
                        Ten questions about your company and its data. Get your gaps and what to fix first.
                      </p>
                      <button
                        type="button"
                        onClick={openAssessment}
                        className="h-12 shrink-0 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        Start Assessment
                      </button>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      A few minutes, no login. You get a report you can share with your team.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* The product line-up at a glance; the full cards follow in the next section. */}
          <div className="hero-enter lg:pt-9" style={enter(0.2)}>
            <div className="ledger-panel rounded-3xl border border-border bg-card/80 p-5 backdrop-blur sm:p-6">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-foreground">Privacy Auto Pilot</p>
                <a href="#products" className="text-xs font-semibold text-primary hover:underline">
                  See all products
                </a>
              </div>
              <ul className="mt-4 space-y-2">
                {SUITE.filter((p) => HERO_PRODUCTS.includes(p.name)).map((p) => (
                  <li key={p.name}>
                    <Link
                      href={p.href ?? '#products'}
                      className={cn(
                        'flex items-center justify-between gap-4 rounded-xl border px-4 py-2.5 transition-colors hover:border-primary/60',
                        p.featured ? 'border-primary/60 bg-primary/10' : 'border-border-subtle bg-background/50',
                      )}
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-foreground">{p.name}</span>
                        <span className="block truncate text-xs text-muted-foreground">{p.tagline}</span>
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                          !p.status.includes('Live')
                            ? 'border-border text-muted-foreground'
                            : 'border-primary/50 bg-primary/10 text-primary',
                        )}
                      >
                        {p.status}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
