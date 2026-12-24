import { useEffect } from 'react'
import { useThemeStore } from '@/stores/themeStore'

export function useTheme() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    const root = document.documentElement

    const mediaQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    const applyTheme = () => {
      const resolvedTheme =
        theme === 'system'
          ? mediaQuery.matches
            ? 'dark'
            : 'light'
          : theme

      root.classList.toggle(
        'dark',
        resolvedTheme === 'dark'
      )
    }

    applyTheme()

    if (theme === 'system') {
      mediaQuery.addEventListener('change', applyTheme)
    }

    return () => {
      mediaQuery.removeEventListener('change', applyTheme)
    }
  }, [theme])
}