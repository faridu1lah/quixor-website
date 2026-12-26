import { cn } from '@/lib/utils'

export function Logo({
  className,
  variant = 'dark',
}: {
  className?: string
  variant?: 'dark' | 'light'
}) {
  const wordColor = variant === 'light' ? 'text-primary-foreground' : 'text-primary'
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="size-8" />
      <span
        className={cn(
          'font-display text-xl font-bold tracking-tight',
          wordColor,
        )}
      >
        Quixor
      </span>
    </span>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="Quixor logo"
    >
      <rect width="40" height="40" rx="11" fill="var(--navy)" />
      {/* Q ring */}
      <circle cx="20" cy="20" r="9.5" stroke="var(--gold)" strokeWidth="3.2" />
      {/* Q tail */}
      <rect
        x="24"
        y="24"
        width="8.5"
        height="3.2"
        rx="1.6"
        transform="rotate(45 24 24)"
        fill="var(--gold)"
      />
      {/* inner dot */}
      <circle cx="20" cy="20" r="2.6" fill="var(--primary-foreground)" />
    </svg>
  )
}
