'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { CHAPTERS } from './content'

/**
 * Single-page navigation for the homepage story: a reading-progress line under the navbar and,
 * on wide screens, a chapter rail on the right that follows the reader and jumps to any chapter.
 */
export function StoryNav() {
  const [active, setActive] = useState<string>(CHAPTERS[0].id)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // The active chapter is the last one whose top has passed 40% of the viewport. Computed on scroll
    // (and on resize), so it stays right after jumps, smooth scrolling and late layout shifts.
    const pickActive = () => {
      const line = window.innerHeight * 0.4
      let current: string = CHAPTERS[0].id
      for (const c of CHAPTERS) {
        const el = document.getElementById(c.id)
        if (el && el.getBoundingClientRect().top <= line) current = c.id
      }
      setActive(current)
    }

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
        pickActive()
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const activeIndex = CHAPTERS.findIndex((c) => c.id === active)

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-16 z-40 h-0.5 bg-transparent" aria-hidden>
        <div
          className="h-full origin-left bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Narrower screens: a compact chapter switcher under the navbar, shown once the story starts. */}
      <div
        className={cn(
          'fixed left-1/2 top-[4.6rem] z-40 -translate-x-1/2 transition-opacity duration-300 xl:hidden',
          activeIndex > 0 ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      >
        <details className="group relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-lg backdrop-blur [&::-webkit-details-marker]:hidden">
            <span className="tabular-nums text-primary">{String(Math.max(activeIndex, 0)).padStart(2, '0')}</span>
            {CHAPTERS[Math.max(activeIndex, 0)].label}
            <span className="text-muted-foreground transition-transform group-open:rotate-180" aria-hidden>
              ▾
            </span>
          </summary>
          <ol className="absolute left-1/2 mt-2 w-56 -translate-x-1/2 rounded-2xl border border-border bg-card/95 p-1.5 shadow-xl backdrop-blur">
            {CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={(e) => (e.currentTarget.closest('details') as HTMLDetailsElement | null)?.removeAttribute('open')}
                  className={cn(
                    'flex gap-2 rounded-xl px-3 py-2 text-sm',
                    c.id === active ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span className="tabular-nums text-primary">{String(i).padStart(2, '0')}</span>
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </details>
      </div>

      <nav
        aria-label="Chapters on this page"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
      >
        <ol className="flex flex-col items-end gap-1">
          {CHAPTERS.map((c, i) => {
            const isActive = c.id === active
            const isPast = i < activeIndex
            return (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="group flex items-center gap-3 py-1 focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      'whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium transition-all',
                      isActive
                        ? 'bg-card/90 text-foreground opacity-100 shadow-[0_0_0_1px_hsl(var(--border))] backdrop-blur'
                        : 'translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100',
                    )}
                  >
                    <span className="mr-1.5 tabular-nums text-primary">{String(i).padStart(2, '0')}</span>
                    {c.label}
                  </span>
                  <span
                    className={cn(
                      'block rounded-full transition-all',
                      isActive
                        ? 'h-3 w-3 bg-primary shadow-[0_0_12px_hsl(var(--primary)/0.7)]'
                        : isPast
                          ? 'h-2 w-2 bg-primary/60'
                          : 'h-2 w-2 bg-muted-foreground/40 group-hover:bg-muted-foreground',
                    )}
                  />
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
