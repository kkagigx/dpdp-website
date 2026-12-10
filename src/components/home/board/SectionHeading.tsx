import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  label: string
  title: ReactNode
  intro?: ReactNode
  className?: string
  children?: ReactNode
}

/** Section opener: a short teal label, a headline and one line of context. */
export function SectionHeading({ label, title, intro, className, children }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-primary">{label}</p>
        <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[2.6rem]">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  )
}
