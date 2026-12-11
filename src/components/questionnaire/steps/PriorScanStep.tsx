'use client'

import { CheckCircle2, Globe } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { LastWebsiteScan } from '@/lib/last-website-scan'

interface PriorScanStepProps {
  scan: LastWebsiteScan
  onUseScan: () => void
  onScanAnother: () => void
}

/** Shown instead of the scan form when this visitor already scanned their website. */
export function PriorScanStep({ scan, onUseScan, onScanAnother }: PriorScanStepProps) {
  const scannedOn = new Date(scan.scannedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">We already have your website scan</h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          No need to scan again. Answer a few questions about your company, and we will combine your answers with
          this scan.
        </p>
      </div>

      <div className="rounded-xl border border-primary/40 bg-primary/[0.06] p-5">
        <div className="flex items-start gap-4">
          <Globe className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
          <div className="min-w-0 flex-1">
            <p className="break-all text-lg font-semibold text-foreground">{scan.domain}</p>
            <p className="text-sm text-muted-foreground">Scanned on {scannedOn}</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-muted-foreground">Privacy quality</dt>
                <dd className="text-lg font-semibold text-foreground">
                  {scan.qualityScore}/100 <span className="text-sm font-medium text-muted-foreground">{scan.qualityRating}</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Findings</dt>
                <dd className="text-lg font-semibold text-foreground">{scan.totalFindings}</dd>
              </div>
              {scan.consentBannerPresent !== undefined ? (
                <div>
                  <dt className="text-xs text-muted-foreground">Consent banner</dt>
                  <dd className="text-lg font-semibold text-foreground">{scan.consentBannerPresent ? 'Found' : 'Not found'}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="button" variant="primary" size="lg" onClick={onUseScan}>
          <CheckCircle2 className="mr-2 h-5 w-5" aria-hidden />
          Continue with this scan
        </Button>
        <button
          type="button"
          onClick={onScanAnother}
          className="text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Scan a different website
        </button>
      </div>
    </div>
  )
}
