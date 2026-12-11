import Link from 'next/link'

type ContactBandProps = { text: string; cta?: string }

/** A slim "talk to us" strip placed between chapters, so contact is never more than a scroll away. */
export function ContactBand({ text, cta = 'Book a free call' }: ContactBandProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-primary/35 bg-primary/[0.06] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base font-medium text-foreground">{text}</p>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {cta}
          </Link>
          <a href="mailto:operations@dpdpconsultancy.in" className="text-sm text-muted-foreground hover:text-foreground">
            operations@dpdpconsultancy.in
          </a>
        </div>
      </div>
    </div>
  )
}
