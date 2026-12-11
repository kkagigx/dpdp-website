import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'
import { PATCHWORK } from './content'

const FACTS = [
  { value: 'Up to ₹250 crore', label: 'The maximum penalty for failing to protect personal data (Sec 8(5)).' },
  { value: '13 May 2027', label: 'When most duties under the DPDP Rules, 2025 apply to every company.' },
  { value: 'Proof is on you', label: 'The company must prove that notice was given and consent was obtained (Sec 6(10)).' },
] as const

const TILT = ['-rotate-2', 'rotate-1', 'rotate-3', '-rotate-1', 'rotate-2', '-rotate-3', 'rotate-1', '-rotate-2', 'rotate-2']

function Tile({ label, kind, i }: { label: string; kind: (typeof PATCHWORK)[number]['kind']; i: number }) {
  return (
    <div
      className={cn(
        'flex min-h-[6.5rem] flex-col justify-between rounded-xl border p-3 text-xs shadow-[0_14px_30px_-18px_rgb(0_0_0/0.9)] transition-transform hover:rotate-0',
        TILT[i % TILT.length],
        kind === 'note' && 'border-amber-300/50 bg-amber-200 text-slate-900',
        kind === 'pdf' && 'border-border bg-slate-100 text-slate-800',
        kind === 'sheet' && 'border-border bg-slate-50 text-slate-800',
        kind === 'app' && 'border-border bg-card text-foreground',
        kind === 'binder' && 'border-emerald-400/40 bg-slate-800 text-slate-100',
      )}
    >
      {kind === 'sheet' && (
        <div className="grid grid-cols-4 gap-0.5" aria-hidden>
          {['bg-red-400', 'bg-amber-300', 'bg-emerald-400', 'bg-red-400', 'bg-emerald-400', 'bg-amber-300', 'bg-red-400', 'bg-amber-300'].map((c, j) => (
            <span key={j} className={cn('h-2 rounded-sm', c)} />
          ))}
        </div>
      )}
      {kind === 'pdf' && (
        <span className="self-start rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white" aria-hidden>
          PDF
        </span>
      )}
      {kind === 'app' && (
        <span className="flex gap-1" aria-hidden>
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60" />
        </span>
      )}
      {kind === 'binder' && (
        <span className="self-start rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300" aria-hidden>
          ✓ Signed off
        </span>
      )}
      <span className="mt-3 font-semibold leading-snug">{label}</span>
    </div>
  )
}

/** Chapter 2: compliance today is a patchwork, not a living engine. */
export function ThePatchwork() {
  return (
    <section id="problem" className="scroll-mt-20 border-y border-border-subtle bg-background-secondary/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why DPDP compliance matters"
          title="Compliance today is a patchwork quilt, not a living engine."
          intro="The DPDP Act applies to every company in India that handles personal data. Most still answer it with spreadsheets and PDFs, while the Act asks for proof, not paperwork."
        />

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.value} className="rounded-2xl border border-border bg-card p-5">
              <dt className="text-3xl font-semibold tracking-tight text-foreground">{f.value}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3" aria-label="Today’s scattered compliance artefacts">
            {PATCHWORK.map((p, i) => (
              <Tile key={p.label} label={p.label} kind={p.kind} i={i} />
            ))}
          </div>

          <div>
            <ul className="space-y-5">
              <li>
                <p className="text-lg font-semibold text-foreground">Spreadsheets go stale the day they are signed off.</p>
                <p className="mt-1 text-muted-foreground">Your systems change every sprint. Last quarter’s register does not.</p>
              </li>
              <li>
                <p className="text-lg font-semibold text-foreground">Policies describe intent, not behaviour.</p>
                <p className="mt-1 text-muted-foreground">
                  Under Sec 6(10) the company must prove that notice was given and consent was obtained.
                </p>
              </li>
              <li>
                <p className="text-lg font-semibold text-foreground">Generic tools do not know your stack.</p>
                <p className="mt-1 text-muted-foreground">
                  There is no one-click privacy tool for your clouds, your vendors and your code.
                </p>
              </li>
            </ul>
            <div className="mt-8 rounded-2xl border border-primary/40 bg-primary/[0.06] p-5">
              <p className="text-lg font-semibold leading-snug text-foreground">
                Is your compliance protecting you, or just helping you sleep better on paper?
              </p>
              <p className="mt-2 text-primary">If the law is live, why is your compliance still static?</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
