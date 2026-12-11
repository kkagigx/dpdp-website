import Link from 'next/link'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { SUITE } from './content'

const LIVE = SUITE.filter((p) => p.status.includes('Live'))
const UPCOMING = SUITE.filter((p) => !p.status.includes('Live'))

export function SuiteGrid() {
  return (
    <section id="products" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Our products"
          title="Products that turn privacy into proof."
          intro="Privacy Auto Pilot covers how outsiders see you, what happens inside your systems and what the people you serve control. Five products are live today."
        >
          <Link
            href="/products"
            className="inline-flex h-11 items-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60"
          >
            Explore the suite
          </Link>
        </SectionHeading>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE.map((p, i) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-muted-foreground">
                    {String(i + 1).padStart(2, '0')} · {p.group}
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-0.5 font-semibold',
                      !p.status.includes('Live')
                        ? 'border-border text-muted-foreground'
                        : 'border-primary/50 bg-primary/10 text-primary',
                    )}
                  >
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{p.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{p.body}</p>
              </>
            )
            const base = cn(
              'flex h-full flex-col rounded-2xl border p-6 transition-colors',
              p.featured
                ? 'border-primary/70 bg-primary/[0.07] shadow-[0_0_0_1px_hsl(var(--primary)/0.25),0_20px_60px_-30px_hsl(var(--primary)/0.6)]'
                : 'border-border bg-card',
            )
            return (
              <li key={p.name}>
                {p.href ? (
                  <Link
                    href={p.href}
                    className={cn(base, 'hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60')}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className={base}>{inner}</div>
                )}
              </li>
            )
          })}

          {/* What we are building next, in the sixth slot so the grid stays even. */}
          <li>
            <div className="flex h-full flex-col rounded-2xl border border-dashed border-border bg-card/40 p-6">
              <p className="text-xs font-medium text-muted-foreground">Coming next</p>
              <ul className="mt-5 flex-1 space-y-5">
                {UPCOMING.map((p) => (
                  <li key={p.name}>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold tracking-tight text-foreground">{p.name}</h3>
                      <span className="shrink-0 rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                        {p.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ol>

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-card/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-foreground">Privacy Auto Pilot runs them as one continuous operation.</p>
          <p className="text-sm text-muted-foreground">One evidence trail. Five products live today. Auto Pilot from Q1 2027.</p>
        </div>
      </div>
    </section>
  )
}
