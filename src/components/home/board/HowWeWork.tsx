import Link from 'next/link'
import { SectionHeading } from './SectionHeading'
import { PARTNER_TYPES, SERVICES } from './content'

/** Chapter 6: services à la carte, and the partners who deliver with us. */
export function HowWeWork() {
  return (
    <section id="how-we-work" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Chapter 6 · How we work"
          title="Tailored to your business. Never one size fits all."
          intro="A bank, a hospital and an AI SaaS company do not need the same privacy programme. Pick what you need from our services, and we build it around your clouds, your laws and your stack."
        >
          <Link
            href="/services"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60"
          >
            See all services
          </Link>
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="ledger-panel rounded-3xl border border-border bg-card p-6 sm:p-8">
            <p className="text-sm font-semibold text-primary">The menu</p>
            <ul className="mt-4 divide-y divide-border-subtle">
              {SERVICES.map((s) => (
                <li key={s.title} className="grid gap-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
                  <span className="font-semibold text-foreground">{s.title}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{s.body}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              Every engagement feeds the same engine, so the work you pay for keeps working after we leave.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex h-12 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Book a DPDP Readiness Sprint
            </Link>
          </div>

          <div className="flex flex-col rounded-3xl border border-border bg-card/70 p-6 sm:p-8">
            <p className="text-sm font-semibold text-primary">Partners</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">Co-deliver. Embed. Grow together.</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              We do not compete with our partners. We strengthen legal, advisory, audit and cyber work with a practical
              DPDP engine.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {PARTNER_TYPES.map((p) => (
                <li key={p} className="rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground">
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <Link
                href="/partnership"
                className="text-sm font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary"
              >
                Explore a partnership
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
