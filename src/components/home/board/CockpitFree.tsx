'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL?.trim() || 'https://app.dpdpconsultancy.in/'

const TICKS = [
  'Privacy notice in English and हिन्दी',
  'Consent by purpose, withdrawal in one click',
  'Preference centre and rights requests',
  'Proof of every choice',
]

const COPY = {
  en: {
    title: 'Your data, your choice',
    purposes: [
      { id: 'delivery', name: 'Order delivery', required: true },
      { id: 'recs', name: 'Recommendations' },
      { id: 'offers', name: 'Offers and marketing' },
    ],
    required: 'Required',
    save: 'Save my choices',
    withdraw: 'Withdraw anytime',
  },
  hi: {
    title: 'आपका डेटा, आपकी पसंद',
    purposes: [
      { id: 'delivery', name: 'ऑर्डर डिलीवरी', required: true },
      { id: 'recs', name: 'सुझाव' },
      { id: 'offers', name: 'ऑफ़र और मार्केटिंग' },
    ],
    required: 'आवश्यक',
    save: 'मेरी पसंद सहेजें',
    withdraw: 'कभी भी वापस लें',
  },
} as const

export function CockpitFree() {
  const [lang, setLang] = useState<'en' | 'hi'>('en')
  const [choices, setChoices] = useState<Record<string, boolean>>({ recs: true, offers: false })
  const [saved, setSaved] = useState(false)
  const t = COPY[lang]

  return (
    <section id="cockpit-free" className="scroll-mt-24 py-6 md:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/40 bg-[linear-gradient(135deg,hsl(var(--gradient-start)/0.16),hsl(var(--gradient-end)/0.06)_55%,transparent)] p-7 sm:p-10 lg:p-14">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="text-sm font-medium text-primary">Free plan, no card</p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
                Consent Cockpit Free. DPDP consent for your website, at no cost.
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {TICKS.map((tick) => (
                  <li key={tick} className="flex items-start gap-3 text-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {tick}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Free covers consent, preferences, privacy notices and rights requests for your public-facing domain.
                Paid plans add your systems, vendors and evidence at scale.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={APP_URL}
                  className="inline-flex h-12 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Get Consent Cockpit Free
                </a>
                <a href="#free-journey" className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary">
                  Or set it up step by step
                </a>
              </div>
            </div>

            {/* A working miniature of the preference centre visitors see. */}
            <div className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-[0_30px_80px_-40px_hsl(var(--primary)/0.7)]">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-foreground">{t.title}</p>
                <div className="flex rounded-full border border-border p-0.5 text-xs" role="group" aria-label="Language">
                  {(['en', 'hi'] as const).map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={lang === l}
                      onClick={() => setLang(l)}
                      className={cn(
                        'rounded-full px-2.5 py-1 font-semibold',
                        lang === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {l === 'en' ? 'EN' : 'हिन्दी'}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="mt-4 divide-y divide-border-subtle rounded-xl border border-border-subtle">
                {t.purposes.map((p) => {
                  const required = 'required' in p && p.required
                  const on = required || !!choices[p.id]
                  return (
                    <li key={p.id} className="flex items-center justify-between px-4 py-3 text-sm">
                      <span className="text-foreground">{p.name}</span>
                      {required ? (
                        <span className="text-xs font-medium text-muted-foreground">{t.required}</span>
                      ) : (
                        <button
                          type="button"
                          role="switch"
                          aria-checked={on}
                          aria-label={p.name}
                          onClick={() => {
                            setSaved(false)
                            setChoices((c) => ({ ...c, [p.id]: !c[p.id] }))
                          }}
                          className={cn(
                            'relative h-6 w-11 rounded-full transition-colors',
                            on ? 'bg-primary' : 'bg-muted',
                          )}
                        >
                          <span
                            className={cn(
                              'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all',
                              on ? 'left-[1.375rem]' : 'left-0.5',
                            )}
                          />
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="h-10 rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
                >
                  {t.save}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChoices({ recs: false, offers: false })
                    setSaved(true)
                  }}
                  className="h-10 rounded-lg border border-border text-sm font-semibold text-foreground"
                >
                  {t.withdraw}
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground" aria-live="polite">
                {saved ? 'Receipt saved · notice v3 · purpose by purpose' : 'Every choice is recorded with the notice version.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
