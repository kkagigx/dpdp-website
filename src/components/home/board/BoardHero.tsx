'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuestionnaireStore } from '@/store/questionnaireStore'
import { cn } from '@/lib/utils'
import { ScanForm } from './ScanForm'
import { WALL_QUESTIONS } from './content'

const enter = (delay: number) => ({ animationDelay: `${delay}s` })

const NOTICE_TAGS = [
  'Children’s data in an AI model',
  'Cross-border data flows',
  'No trace of consent',
  'Vendor accountability unclear',
]

/** Prologue: the night the notice arrives. Opens the homepage story. */
export function BoardHero() {
  const [picked, setPicked] = useState(0)
  const q = WALL_QUESTIONS[picked]
  const openAssessment = () => useQuestionnaireStore.getState().openModal()

  return (
    <section id="story" className="relative scroll-mt-20 overflow-hidden pb-20 pt-24 md:pb-24 md:pt-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="#consent-manager"
          className="hero-enter mb-10 inline-flex max-w-full items-center gap-3 rounded-full border border-amber-400/40 bg-amber-400/10 py-1.5 pl-1.5 pr-4 text-sm text-foreground transition-colors hover:bg-amber-400/15"
          style={enter(0)}
        >
          <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-semibold text-slate-950">New</span>
          <span className="truncate">Consent Manager registration is open. Check if your company qualifies.</span>
        </Link>

        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
          <div>
            <p className="hero-enter text-sm font-medium text-amber-300" style={enter(0.05)}>
              India’s DPDP Act, 2023 · Most duties apply from 13 May 2027
            </p>
            <h1
              className="hero-enter mt-4 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-6xl"
              style={enter(0.1)}
            >
              DPDP compliance you can <span className="gradient-text">prove</span>, not just promise.
            </h1>
            <p className="hero-enter mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground" style={enter(0.18)}>
              We help Indian companies turn the DPDP Act into working consent, controlled data and audit-ready
              evidence. Find out where you stand with a free scan of your website.
            </p>

            <div className="hero-enter mt-8" style={enter(0.26)}>
              <ScanForm />
              <p className="mt-3 text-sm text-muted-foreground">
                Free · About 90 seconds · No login · Checked against the DPDP Act, 2023
              </p>
            </div>

            <div className="hero-enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm" style={enter(0.32)}>
              <button
                type="button"
                onClick={openAssessment}
                className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 transition-colors hover:decoration-primary"
              >
                Start the free assessment
              </button>
              <a href="#problem" className="text-muted-foreground transition-colors hover:text-foreground">
                See what happens if you wait
              </a>
            </div>
          </div>

          <div className="hero-enter space-y-4" style={enter(0.2)}>
            {/* The notice */}
            <div className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-[linear-gradient(135deg,hsl(32_90%_45%/0.22),hsl(12_80%_40%/0.10)_60%,transparent)] p-6 sm:p-7">
              <p className="text-xs font-semibold text-amber-300">A scene from 14 March 2030 · Legal notice</p>
              <p className="mt-3 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">₹250 crore</p>
              <p className="mt-2 text-base text-foreground/90">
                The maximum penalty under the DPDP Act. One notice, and no single trusted answer in the room.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {NOTICE_TAGS.map((t) => (
                  <li key={t} className="rounded-md border border-amber-400/30 bg-background/40 px-2.5 py-1 text-xs text-foreground/90">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Questions on the wall */}
            <div className="ledger-panel rounded-3xl border border-border bg-card/80 p-5 backdrop-blur sm:p-6">
              <p className="text-sm font-semibold text-foreground">Questions on the wall</p>
              <ul className="mt-3 grid gap-1.5">
                {WALL_QUESTIONS.map((w, i) => (
                  <li key={w.q}>
                    <button
                      type="button"
                      onClick={() => setPicked(i)}
                      aria-pressed={picked === i}
                      className={cn(
                        'w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                        picked === i
                          ? 'border-primary/70 bg-primary/10 text-foreground'
                          : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
                      )}
                    >
                      {w.q}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-border-subtle pt-4" aria-live="polite">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">If you start now: </span>
                  {q.answer}
                </p>
                <Link
                  href={q.href}
                  className="mt-3 inline-flex rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  {q.product}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
