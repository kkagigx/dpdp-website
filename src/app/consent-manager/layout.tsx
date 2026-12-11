import type { Metadata } from 'next'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { FaqJsonLd } from '@/components/seo/FaqJsonLd'
import { CONSENT_MANAGER_FAQS } from '@/components/home/board/content'
import { pageSeo } from '@/lib/page-metadata'

export const metadata: Metadata = pageSeo({
  title: 'What is a Consent Manager under the DPDP Act?',
  description:
    'A Consent Manager is registered with the Data Protection Board of India and lets people give, manage, review and withdraw consent across businesses. Registration opened on 13 November 2026. Check if your company qualifies.',
  path: '/consent-manager',
  keywords: [
    'Consent Manager DPDP',
    'Consent Manager registration India',
    'DPDP Rules 2025 Consent Manager',
    'Data Protection Board Consent Manager',
    'DPDP Consultancy',
  ],
})

export default function ConsentManagerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Consent Manager', href: '/consent-manager' }]} />
      <FaqJsonLd faqs={CONSENT_MANAGER_FAQS} />
      {children}
    </>
  )
}
