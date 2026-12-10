'use client'

import { useCallback, useEffect, type ReactNode } from 'react'
import { ThemeContext } from '@/hooks/useTheme'

/**
 * The site has one theme: the dark deck theme in app/skin.css.
 * The context stays so anything reading useTheme() keeps working; the toggle does nothing.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  const toggleTheme = useCallback(() => {}, [])

  return <ThemeContext.Provider value={{ theme: 'dark', toggleTheme }}>{children}</ThemeContext.Provider>
}
