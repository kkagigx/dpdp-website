import Link from 'next/link'
import { SectionHeading } from './SectionHeading'
import { TEAMS } from './content'

/** Chapter 1: who we help. Every team that answers for DPDP finds its own question here. */
export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Chapter 1 · Who we help"
          title="Built for every team that answers for DPDP."
          intro="DPDP is not only a legal task. It touches the board, privacy, legal, security, engineering and audit. Today each team holds one piece. We give all of them one source of truth."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TEAMS.map((t) => (
            <li key={t.role}>
              <Link
                href={t.href}
                className="ledger-panel group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                <p className="text-sm font-medium text-primary">{t.role}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">{t.asks}</h3>
                <dl className="mt-5 flex-1 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-medium text-muted-foreground">Today</dt>
                    <dd className="text-foreground/80">{t.today}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-muted-foreground">With us</dt>
                    <dd className="text-foreground">{t.withUs}</dd>
                  </div>
                </dl>
                <span className="mt-5 inline-flex self-start rounded-full border border-primary/50 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors group-hover:bg-primary/20">
                  {t.product}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
