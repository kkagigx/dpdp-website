'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CM_FITS, CM_OFFER, CONSENT_MANAGER_OPENS, ELIGIBILITY, FIDUCIARY_DUTIES_BEGIN } from './content'

const DAY = 86_400_000
const FILING_TARGET = '2027-02-01T00:00:00+05:30'

function daysBetween(from: number, to: string) {
  return Math.max(0, Math.ceil((Date.parse(to) - from) / DAY))
}

export function ConsentManagerSection() {
  // Counts render after mount so server and client HTML match.
  const [now, setNow] = useState<number | null>(null)
  const [ticked, setTicked] = useState<boolean[]>(() => ELIGIBILITY.map(() => false))

  useEffect(() => {
    queueMicrotask(() => setNow(Date.now()))
  }, [])

  const opens = Date.parse(CONSENT_MANAGER_OPENS)
  const ends = Date.parse(FIDUCIARY_DUTIES_BEGIN)
  const daysLeft = now === null ? null : daysBetween(now, FIDUCIARY_DUTIES_BEGIN)
  const daysIn = now === null ? null : Math.max(0, Math.floor((now - opens) / DAY))
  const progress = now === null ? 0 : Math.min(100, Math.max(0, ((now - opens) / (ends - opens)) * 100))
  const targetPos = ((Date.parse(FILING_TARGET) - opens) / (ends - opens)) * 100
  const met = ticked.filter(Boolean).length

  return (
    <section
      id="consent-manager"
      className="relative scroll-mt-24 overflow-hidden border-y border-primary/25 bg-[linear-gradient(180deg,hsl(var(--primary)/0.10),hsl(var(--primary)/0.03))] py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-primary motion-safe:animate-pulse" aria-hidden />
              Consent Manager registration, open now
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
              Become a registered Consent Manager while the window is open.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              A Consent Manager is registered with the Data Protection Board and lets people give, manage, review and
              withdraw consent through one accessible, transparent and interoperable platform (Sec 2(g)). We bring the
              technology and walk you through registration.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card px-6 py-5 lg:w-72">
            <p className="text-sm text-muted-foreground">Data Fiduciary duties begin in</p>
            <p className="mt-1 text-5xl font-semibold tracking-tight text-primary">
              {daysLeft ?? '\u00a0'}
              <span className="ml-2 text-lg font-medium text-foreground">days</span>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">13 May 2027. Our recommended filing target: February 2027.</p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card/70 px-6 py-6">
          <div className="relative h-1.5 rounded-full bg-muted">
            <div className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${progress}%` }} />
            <span className="absolute -top-1.5 left-0 h-4 w-4 -translate-x-1/2 rounded-full bg-primary" aria-hidden />
            <span
              className="absolute -top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-amber-400 bg-card"
              style={{ left: `${targetPos}%` }}
              aria-hidden
            />
            <span className="absolute -top-1.5 right-0 h-4 w-4 translate-x-1/2 rounded-full border-2 border-foreground bg-card" aria-hidden />
          </div>
          <div className="mt-5 grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <p className="font-semibold text-primary">13 Nov 2026</p>
              <p className="text-foreground">
                Registration opens.{daysIn !== null ? ` You are here, ${daysIn} days in.` : ''}
              </p>
            </div>
            <div className="sm:text-center">
              <p className="font-semibold text-amber-500 dark:text-amber-300">February 2027</p>
              <p className="text-foreground">Our recommended target to file</p>
            </div>
            <div className="sm:text-right">
              <p className="font-semibold text-foreground">13 May 2027</p>
              <p className="text-foreground">Most Data Fiduciary duties begin</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div id="eligibility" className="scroll-mt-24 rounded-3xl border border-border bg-card p-6 sm:p-7">
            <h3 className="text-xl font-semibold text-foreground">Check your eligibility in 20 seconds</h3>
            <ul className="mt-5 space-y-2.5">
              {ELIGIBILITY.map((item, i) => (
                <li key={item}>
                  <label
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors',
                      ticked[i] ? 'border-primary/60 bg-primary/10' : 'border-border hover:border-primary/40',
                    )}
                  >
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={ticked[i]}
                      onChange={() => setTicked((t) => t.map((v, j) => (j === i ? !v : v)))}
                    />
                    <span
                      className={cn(
                        'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border peer-focus-visible:ring-2 peer-focus-visible:ring-primary/60',
                        ticked[i] ? 'border-primary bg-primary text-primary-foreground' : 'border-muted-foreground/60',
                      )}
                    >
                      {ticked[i] ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}
                    </span>
                    <span className="font-medium text-foreground">{item}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl border border-primary/30 bg-primary/[0.06] px-4 py-3" aria-live="polite">
              <p className="text-sm font-semibold text-primary">
                {met} of {ELIGIBILITY.length} business conditions met
              </p>
              <p className="text-xs text-muted-foreground">
                {met === ELIGIBILITY.length
                  ? 'You look ready for a readiness review.'
                  : 'Tick the conditions you meet to see where you stand.'}
              </p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              A summary of the conditions in the DPDP Rules, 2025. The Data Protection Board of India decides every
              registration.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex h-12 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Book a Consent Manager readiness call
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground">What we bring to your Consent Manager business</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {CM_OFFER.map((o) => (
                <div key={o.title} className="rounded-2xl border border-border bg-card p-5">
                  <p className="font-semibold text-foreground">{o.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="mr-1 font-semibold text-foreground">A natural fit for</span>
              {CM_FITS.map((f) => (
                <span key={f} className="rounded-full border border-border bg-card px-3 py-1 text-foreground">
                  {f}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Not the same as Consent Cockpit: Consent Cockpit is the consent management platform your business uses. A
              Consent Manager is a company registered with the Board that people use to manage consent across many
              businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
