'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { PENALTIES, STARTED, WAITED } from './content'

type Path = 'waited' | 'started'

export function TwoCompanies() {
  const [path, setPath] = useState<Path>('waited')
  const entries = path === 'waited' ? WAITED : STARTED
  const max = PENALTIES[0].amount

  return (
    <section className="relative border-b border-border-subtle bg-background-secondary/60 pb-20 pt-16 md:pb-28 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading label="Same law, two endings" title="Two companies. One deadline." intro="Both read the same Act in 2026. Only one started building proof." />

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div>
            <div role="tablist" aria-label="Choose a company" className="inline-flex rounded-full border border-border bg-card p-1">
              {(
                [
                  ['waited', 'The one that waited'],
                  ['started', 'The one that started in 2026'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={path === id}
                  onClick={() => setPath(id)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                    path === id
                      ? id === 'waited'
                        ? 'bg-[hsl(var(--brand-red))] text-white'
                        : 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2" aria-live="polite">
              {entries.map((e) => (
                <li
                  key={`${path}-${e.when}`}
                  className={cn(
                    'rounded-2xl border bg-card p-5 transition-colors',
                    path === 'waited' ? 'border-[hsl(var(--brand-red)/0.35)]' : 'border-primary/40',
                  )}
                >
                  <p
                    className={cn(
                      'text-sm font-semibold',
                      path === 'waited' ? 'text-[hsl(var(--brand-red))]' : 'text-primary',
                    )}
                  >
                    {e.when}
                  </p>
                  <p className="mt-2 leading-relaxed text-foreground">{e.text}</p>
                </li>
              ))}
            </ol>

            <p
              className={cn(
                'mt-6 border-l-2 pl-4 text-base font-medium',
                path === 'waited'
                  ? 'border-[hsl(var(--brand-red))] text-[hsl(var(--brand-red))]'
                  : 'border-primary text-primary',
              )}
            >
              {path === 'waited'
                ? 'Same law, same deadline. One board meeting becomes a crisis.'
                : 'Same law, same deadline. One board meeting becomes a formality.'}
            </p>
          </div>

          <div className="ledger-panel rounded-3xl border border-border bg-card p-6 sm:p-7">
            <h3 className="text-base font-semibold text-foreground">DPDP penalty ladder</h3>
            <ul className="mt-6 space-y-5">
              {PENALTIES.map((p) => (
                <li key={p.label}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="whitespace-nowrap text-2xl font-semibold tracking-tight text-foreground">₹{p.amount} crore</span>
                    <span className="text-sm text-muted-foreground">
                      {p.label} · {p.section}
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-muted">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
                      style={{ width: `${(p.amount / max) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Maximums under the Schedule to the DPDP Act, 2023, set by the Data Protection Board case by case.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
