'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { BELIEFS, LAW_EXAMPLES } from './content'

const STEPS = [
  { key: 'law', title: 'The law says' },
  { key: 'systems', title: 'Your systems do it' },
  { key: 'proof', title: 'You keep the proof' },
] as const

/** Chapter 3: why the company exists, explained for readers who have never read the Act. */
export function WhyWeExist() {
  const [id, setId] = useState(LAW_EXAMPLES[0].id)
  const ex = LAW_EXAMPLES.find((e) => e.id === id) ?? LAW_EXAMPLES[0]

  return (
    <section id="why-we-exist" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Chapter 3 · Why we exist"
          title={
            <>
              We turn India’s privacy law into something your company can <span className="gradient-text">run and prove</span>.
            </>
          }
          intro="The Digital Personal Data Protection (DPDP) Act sets the rules for how every company in India handles people’s personal data. Most companies answer it with documents. We help you answer it with working systems, and keep the proof."
        />

        <div className="ledger-panel mt-12 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base font-semibold text-foreground">How it works, with one example</p>
            <div role="tablist" aria-label="Pick an example" className="flex flex-wrap gap-2">
              {LAW_EXAMPLES.map((e) => (
                <button
                  key={e.id}
                  role="tab"
                  type="button"
                  aria-selected={id === e.id}
                  onClick={() => setId(e.id)}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60',
                    id === e.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted-foreground hover:text-foreground',
                  )}
                >
                  {e.tab}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mt-8">
            {/* The line that connects the three steps, with a light that travels along it. */}
            <div className="absolute left-[16.6%] right-[16.6%] top-5 hidden h-px bg-gradient-to-r from-primary/25 via-primary/60 to-primary/25 md:block" aria-hidden>
              <span className="engine-pulse absolute -top-1 h-2.5 w-10 -translate-x-1/2 rounded-full bg-primary blur-[3px]" />
            </div>

            <ol className="relative grid gap-4 md:grid-cols-3" aria-live="polite">
              {STEPS.map((s, i) => (
                <li key={s.key} className="flex flex-col items-center text-center">
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold',
                      i === 2
                        ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_20px_-4px_hsl(var(--primary)/0.8)]'
                        : 'border-primary/50 bg-background text-primary',
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="mt-4 flex h-full w-full flex-col rounded-2xl border border-border-subtle bg-background/60 p-5 text-left">
                    <p className="text-sm font-semibold text-primary">{s.title}</p>
                    <p className="mt-2 leading-relaxed text-foreground">{ex[s.key]}</p>
                    <div className="mt-auto pt-4 text-xs text-muted-foreground">
                      {s.key === 'law' && <>DPDP Act, {ex.section}</>}
                      {s.key === 'systems' && (
                        <Link href={ex.href} className="font-semibold text-primary hover:underline">
                          With {ex.product}
                        </Link>
                      )}
                      {s.key === 'proof' && <>Ready whenever anyone asks</>}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {BELIEFS.map((b) => (
            <li key={b.title} className="flex gap-4 rounded-2xl border border-border bg-card/70 p-5">
              <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.8)]" aria-hidden />
              <span>
                <span className="block font-semibold text-foreground">{b.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{b.body}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground">
          DPDP Consultancy is an Indian privacy technology company, powered by AGIGx Global.
        </p>
      </div>
    </section>
  )
}
