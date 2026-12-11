import Link from 'next/link'
import { Plus } from 'lucide-react'
import { ConsentManagerSection } from '@/components/home/board/ConsentManagerSection'
import { Epilogue } from '@/components/home/board/Epilogue'
import { CONSENT_MANAGER_FAQS } from '@/components/home/board/content'

const STEPS = [
  { title: 'A person gives consent once', body: 'Through the Consent Manager’s app or website, instead of a different form on every company’s site.' },
  { title: 'Companies receive it', body: 'Each business sees the consent for its own purpose, and acts on it.' },
  { title: 'The person stays in control', body: 'They can review, change or withdraw any consent, for any company, in one place.' },
]

/** Explains what a Consent Manager is, in plain words, and how to register. */
export default function ConsentManagerPage() {
  return (
    <>
      <section className="pb-16 pt-28 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-primary">DPDP Act, 2023 · Sec 2(g) and Sec 6</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
            What is a Consent Manager?
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Under India’s DPDP Act, a Consent Manager is a company registered with the Data Protection Board that gives
            people one place to give, manage, review and withdraw their consent across many businesses. Think of it as a
            single, trusted dashboard for a person’s data permissions.
          </p>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                <p className="mt-4 font-semibold text-foreground">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            A Consent Manager is not the same as a consent management platform. A platform such as{' '}
            <Link href="/consent-management" className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4">
              Consent Cockpit
            </Link>{' '}
            is software a business uses for its own customers. A Consent Manager is a registered company that people use
            across many businesses.
          </p>
        </div>
      </section>

      <ConsentManagerSection />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Common questions</h2>
          <div className="mt-6 border-t border-border">
            {CONSENT_MANAGER_FAQS.map((f, i) => (
              <details key={f.question} open={i === 0} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <Plus className="mt-0.5 h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden />
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Epilogue />
    </>
  )
}
