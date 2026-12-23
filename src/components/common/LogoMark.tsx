import { HeartPulse } from 'lucide-react'

import { useIsChristmasSeason } from '../../hooks/useIsChristmasSeason'
import { cn } from '../../lib/cn'

type LogoMarkProps = {
  className?: string
}

export function LogoMark({ className }: LogoMarkProps) {
  const isChristmasSeason = useIsChristmasSeason()

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full border border-white/70 bg-vetkathia-primary text-white shadow-card',
        className,
      )}
    >
      <HeartPulse className="h-5 w-5" aria-hidden="true" />
      {isChristmasSeason ? <SantaHat /> : null}
    </span>
  )
}

function SantaHat() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute -right-[16%] -top-[31%] w-[76%] rotate-[24deg]"
      fill="none"
      viewBox="0 0 48 36"
    >
      <path
        d="M7 27C9 13 17 4 27 4c8 0 13 5 15 14l-5 2c-1-3-2-5-4-6 3 4 5 8 6 13Z"
        fill="#c4122f"
      />
      <path d="M33 14c-2-2-5-2-7-1 4 3 6 8 7 14h6c-1-5-3-9-6-13Z" fill="#9c0d25" />
      <rect fill="#fff" height="9" rx="4.5" stroke="#eadbd2" width="40" x="3" y="25" />
      <circle cx="41" cy="20" fill="#fff" r="5" stroke="#eadbd2" />
    </svg>
  )
}
