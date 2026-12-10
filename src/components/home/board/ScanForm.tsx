'use client'

import { useId, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

type ScanFormProps = {
  buttonLabel?: string
  className?: string
}

/**
 * Hands the domain to the existing Privacy Exposed page (/privacy-exposed?q=),
 * which already reads `q`. The scan itself is unchanged.
 */
export function ScanForm({ buttonLabel = 'Scan my website free', className }: ScanFormProps) {
  const router = useRouter()
  const inputId = useId()
  const [domain, setDomain] = useState('')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const value = domain.trim()
    router.push(value ? `/privacy-exposed?q=${encodeURIComponent(value)}` : '/privacy-exposed')
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        'flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-border bg-card/80 p-2 backdrop-blur sm:flex-row sm:items-center',
        className,
      )}
    >
      <label htmlFor={inputId} className="sr-only">
        Your website address
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        placeholder="yourcompany.in"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
        className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      />
      <button
        type="submit"
        className="h-12 shrink-0 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {buttonLabel}
      </button>
    </form>
  )
}
