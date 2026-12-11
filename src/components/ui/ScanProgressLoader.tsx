'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ExternalLink, Loader2, ShieldCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export type AnalysisStep = {
  label: string
  icon: React.ComponentType<{ className?: string }>
}

interface ScanProgressLoaderProps {
  domain: string
  activeStep: number
  steps: AnalysisStep[]
  className?: string
}

/** One plain line under each step, so people know what is being checked and why. */
const STEP_DETAIL: Record<string, string> = {
  'Reading public pages': 'Opening the pages anyone can see, the way a visitor would.',
  'Reading the notice': 'Looking for a privacy notice and what it tells people.',
  'Checking cookies and trackers': 'Seeing what loads before a visitor says yes.',
  'Scoring privacy quality': 'Comparing what we found with the DPDP Act, section by section.',
  'Preparing the report': 'Putting your results together in plain words.',
}

/** Short DPDP facts shown while waiting, each with the product that helps. Links open in a new tab. */
const WHILE_YOU_WAIT = [
  {
    fact: 'Consent must be asked before tracking or marketing starts, not after.',
    section: 'Sec 6',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    fact: 'People must be able to withdraw consent as easily as they gave it.',
    section: 'Sec 6(4)',
    product: 'Consent Cockpit',
    href: '/consent-management',
  },
  {
    fact: 'Personal data must be deleted once the purpose it was collected for is served.',
    section: 'Sec 8(7)',
    product: 'Privacy Runway',
    href: '/data-discovery',
  },
  {
    fact: 'Weak security safeguards can cost up to ₹250 crore.',
    section: 'Sec 8(5)',
    product: 'Cloud Guardrail',
    href: '/infra-posture',
  },
  {
    fact: 'Most duties under the DPDP Rules, 2025 apply from 13 May 2027.',
    section: 'DPDP Rules, 2025',
    product: 'Privacy Pitstop',
    href: '/privacy-pitstop',
  },
]

const TYPICAL_SECONDS = 90
const FACT_SECONDS = 8

function formatElapsed(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export function ScanProgressLoader({ domain, activeStep, steps, className }: ScanProgressLoaderProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const [elapsed, setElapsed] = useState(0)

  // Keep the page behind still while the scan runs; Escape does not dismiss the scan.
  useEffect(() => {
    const originalStyle = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    window.addEventListener('keydown', handleKeyDown, true)
    modalRef.current?.focus()
    const timer = window.setInterval(() => setElapsed((t) => t + 1), 1000)
    return () => {
      document.body.style.overflow = originalStyle
      window.removeEventListener('keydown', handleKeyDown, true)
      window.clearInterval(timer)
    }
  }, [])

  const current = Math.min(Math.max(activeStep, 0), steps.length - 1)
  // Progress moves with the real scan phase; it never claims to be done before the last step.
  const percent = Math.max(6, Math.min(96, ((current + 0.5) / steps.length) * 100))
  const fact = WHILE_YOU_WAIT[Math.floor(elapsed / FACT_SECONDS) % WHILE_YOU_WAIT.length]
  const slow = elapsed > 120

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scan-loader-title"
      aria-describedby="scan-loader-desc"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/85 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => e.stopPropagation()}
    >
      <div aria-live="polite" className="sr-only">
        Scanning {domain}. Step {current + 1} of {steps.length}: {steps[current]?.label}.
      </div>

      <motion.div
        ref={modalRef}
        tabIndex={-1}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'ledger-panel max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-border bg-card p-6 text-left shadow-2xl focus:outline-none sm:p-8',
          className,
        )}
      >
        {/* What is happening */}
        <div className="flex items-start gap-4">
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10">
            <ShieldCheck className="h-6 w-6 text-primary" aria-hidden />
            <span className="absolute -right-1 -top-1 flex h-3 w-3" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
            </span>
          </span>
          <div className="min-w-0">
            <h2 id="scan-loader-title" className="text-xl font-semibold tracking-tight text-foreground">
              Scanning <span className="break-all text-primary">{domain}</span>
            </h2>
            <p id="scan-loader-desc" className="mt-1 text-sm text-muted-foreground">
              {slow
                ? 'Taking a little longer than usual. Large websites can take up to 3 minutes.'
                : `Usually about ${TYPICAL_SECONDS} seconds. Please keep this page open.`}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex items-baseline justify-between text-xs text-muted-foreground">
            <span>
              Step {current + 1} of {steps.length}
            </span>
            <span className="tabular-nums">{formatElapsed(elapsed)}</span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
            aria-label="Scan progress"
          >
            <div
              className="relative h-full rounded-full bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] transition-[width] duration-700 ease-out"
              style={{ width: `${percent}%` }}
            >
              <span className="absolute inset-0 animate-pulse bg-white/20 motion-reduce:animate-none" aria-hidden />
            </div>
          </div>
        </div>

        {/* Steps */}
        <ol className="mt-6 space-y-1">
          {steps.map((step, i) => {
            const done = i < current
            const active = i === current
            return (
              <li
                key={step.label}
                className={cn(
                  'flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors',
                  active && 'bg-primary/[0.08]',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                    done && 'bg-primary text-primary-foreground',
                    active && 'text-primary',
                    !done && !active && 'border border-border',
                  )}
                  aria-hidden
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : active ? (
                    <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                  ) : null}
                </span>
                <span className="min-w-0">
                  <span
                    className={cn(
                      'block text-sm',
                      done && 'text-muted-foreground',
                      active && 'font-semibold text-foreground',
                      !done && !active && 'text-muted-foreground/70',
                    )}
                  >
                    {step.label}
                    {done ? <span className="sr-only"> (done)</span> : null}
                  </span>
                  {active && STEP_DETAIL[step.label] ? (
                    <span className="mt-0.5 block text-xs text-muted-foreground">{STEP_DETAIL[step.label]}</span>
                  ) : null}
                </span>
              </li>
            )
          })}
        </ol>

        {/* While you wait: one fact at a time, with the product that helps */}
        <div className="mt-6 rounded-2xl border border-border-subtle bg-background/60 p-4">
          <p className="text-xs font-medium text-muted-foreground">While you wait</p>
          <div className="relative mt-1.5 min-h-[4.5rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={fact.fact}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm leading-relaxed text-foreground">
                  {fact.fact} <span className="text-muted-foreground">({fact.section})</span>
                </p>
                <a
                  href={fact.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  How {fact.product} helps
                  <ExternalLink className="h-3 w-3" aria-hidden />
                  <span className="sr-only">(opens in a new tab, your scan keeps running)</span>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          We only read pages anyone can open. Nothing is installed on your website.
        </p>
      </motion.div>
    </div>
  )
}
