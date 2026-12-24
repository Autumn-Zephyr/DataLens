import { Sun, Moon, Monitor } from 'lucide-react'

import { Button } from '@/components/ui/button'

import {
  useThemeStore,
  type Theme,
} from '@/stores/themeStore'

const themeOptions = [
  {
    value: 'light',
    label: 'Light mode',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark mode',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System preference',
    icon: Monitor,
  },
] as const

export default function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  return (
    <div
      role="group"
      aria-label="Appearance"
      className="inline-flex items-center gap-1
                 rounded-lg border bg-card p-1"
    >
      {themeOptions.map((option) => {
        const Icon = option.icon

        return (
          <Button
            key={option.value}
            type="button"
            size="icon"
            variant={
              theme === option.value
                ? 'secondary'
                : 'ghost'
            }
            aria-label={option.label}
            aria-pressed={theme === option.value}
            title={option.label}
            onClick={() => {
              setTheme(option.value as Theme)
            }}
          >
            <Icon className="size-4" />
          </Button>
        )
      })}
    </div>
  )
}