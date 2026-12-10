'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ThemeScreenshot } from '@/components/ui/ThemeScreenshot'
import { adminShot } from '@/lib/agigx-ui-screenshots'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

const TABS = [
  { id: 'dashboard', label: 'Privacy dashboard', shot: adminShot('cmp-dashboard.png') },
  { id: 'logs', label: 'Consent logs', shot: adminShot('cmp-consent-logs.png') },
  { id: 'purpose', label: 'Purpose consent', shot: adminShot('cmp-purpose-consent-logs.png') },
] as const

const PROVES = [
  'A privacy score and DPDP readiness for every domain.',
  'Coverage as met, partial or missing, with next steps.',
  'A risk level your board can read at a glance.',
]

const STATS = [
  { value: '47', label: 'connector types for data discovery' },
  { value: '5 SDKs', label: 'web, React Native, iOS, Android, Flutter' },
  { value: 'Per purpose', label: 'consent and withdrawal, with the notice version' },
  { value: 'SaaS or self-hosted', label: 'keep data in your own environment' },
]

export function ProofSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('dashboard')
  const active = TABS.find((t) => t.id === tab) ?? TABS[0]

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Customers and proof"
          title="Real product. Personal details kept private."
          intro="Consent Cockpit under a privacy lens: the proof stays sharp, the people stay blurred."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <div role="tablist" aria-label="Product screens" className="flex flex-wrap gap-2">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                    tab === t.id
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="ledger-panel relative mt-4 aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card">
              <ThemeScreenshot
                dark={active.shot.dark}
                light={active.shot.light}
                alt={`${active.label} in Consent Cockpit, with personal details blurred`}
                className="object-cover blur-[1.5px]"
              />
              <span className="absolute bottom-3 left-3 z-20 rounded-full border border-border bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                Privacy lens · demo data
              </span>
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-foreground">What this screen proves</h3>
            <ol className="mt-4 space-y-3">
              {PROVES.map((p, i) => (
                <li key={p} className="flex gap-3 text-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/50 text-xs font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{p}</span>
                </li>
              ))}
            </ol>

            <dl className="mt-8 grid grid-cols-2 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-lg font-semibold leading-tight text-foreground">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto pt-8">
              <p className="text-sm text-muted-foreground">Want to see it unblurred? We show everything in a live demo.</p>
              <Link
                href="/contact"
                className="mt-3 inline-flex h-11 items-center rounded-xl border border-primary/60 px-5 text-sm font-semibold text-foreground transition-colors hover:bg-primary/10"
              >
                Book a live demo
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-border-subtle pt-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-semibold text-foreground">Customers</p>
            <ul className="flex flex-1 flex-wrap items-center gap-3 md:justify-center" aria-label="Customer logos, kept private">
              {Array.from({ length: 6 }).map((_, i) => (
                <li key={i} aria-hidden className="h-9 w-28 rounded-lg bg-muted/80 blur-[3px]" />
              ))}
            </ul>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              Names stay private until each customer says otherwise. Logos appear here with written permission.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
