import { PATHS } from './paths'
import type { IconName } from './names'

interface IconProps {
  name: IconName
  className?: string
}

export function Icon({ name, className = 'h-4 w-4' }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  )
}

export type { IconName } from './names'
