import Link from 'next/link'
import { Plus } from 'lucide-react'
import type { DpdpFaqItem } from '@/lib/dpdp-faqs'
import { SectionHeading } from './SectionHeading'
import { HOME_BOARD_FAQS } from './content'

function FaqColumn({ items, openFirst }: { items: DpdpFaqItem[]; openFirst?: boolean }) {
  return (
    <div>
      <div className="border-t border-border">
        {items.map((f, i) => (
          <details key={f.question} open={openFirst && i === 0} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
              {f.question}
              <Plus className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden />
            </summary>
            <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

export function BoardFaq() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Questions"
          title="DPDP questions, answered plainly."
          intro="The DPDP Act, 2023 and the DPDP Rules, 2025 in plain English, with the section behind every answer."
        >
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60"
          >
            Ask a DPDP expert
          </Link>
        </SectionHeading>
        <div className="mt-12 grid gap-x-10 lg:grid-cols-2">
          <FaqColumn items={HOME_BOARD_FAQS.slice(0, 3)} openFirst />
          <FaqColumn items={HOME_BOARD_FAQS.slice(3)} />
        </div>
      </div>
    </section>
  )
}
