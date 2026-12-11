import type { AnalysisResult } from '@/lib/privacy-pitstop/types'
import { privacyQualityScore, qualityRatingText } from '@/lib/privacy-pitstop/score-display'

/**
 * The visitor's most recent website scan (Privacy Exposed or Privacy Pitstop), kept in this browser
 * only, so Start Assessment can reuse it instead of asking them to scan again. Summary figures only;
 * no personal data. Expires after 30 days.
 */
export type LastWebsiteScan = {
  domain: string
  scanId?: string
  scannedAt: string
  qualityScore: number
  qualityRating: string
  totalFindings: number
  consentBannerPresent?: boolean
  consentRejectOption?: boolean
}

const STORAGE_KEY = 'dpdp-last-website-scan'
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000

export function saveLastWebsiteScan(result: AnalysisResult): void {
  try {
    const qualityScore = privacyQualityScore(result.riskScore)
    const record: LastWebsiteScan = {
      domain: result.domain,
      scanId: result.scanId,
      scannedAt: result.analyzedAt || new Date().toISOString(),
      qualityScore,
      qualityRating: qualityRatingText(qualityScore),
      totalFindings: result.totalFindings ?? 0,
      consentBannerPresent: result.consentBannerPresent,
      consentRejectOption: result.consentRejectOption,
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Storage blocked or a partial result: the assessment simply offers a fresh scan.
  }
}

export function loadLastWebsiteScan(): LastWebsiteScan | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const record = JSON.parse(raw) as LastWebsiteScan
    if (!record?.domain || typeof record.qualityScore !== 'number') return null
    const age = Date.now() - Date.parse(record.scannedAt)
    if (!Number.isFinite(age) || age > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    return record
  } catch {
    return null
  }
}

export function clearLastWebsiteScan(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing to clear.
  }
}
