import { useEffect, useState } from 'react'
import { getInitialTheme, saveTheme, type Theme } from '../lib/storage'

/** Keeps <html class="dark"> and localStorage in sync with the UI theme. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    saveTheme(theme)
  }, [theme])

  const toggleTheme = () =>
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}
