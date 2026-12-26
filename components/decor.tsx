import { cn } from '@/lib/utils'

/**
 * Abstract geometric shapes inspired by the Quixor logo (rings, curves, dots).
 * Purely decorative — hidden from screen readers.
 */

export function RingShape({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="12" opacity="0.9" />
      <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="12" opacity="0.5" />
    </svg>
  )
}

export function DottedGrid({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      {Array.from({ length: 6 }).map((_, r) =>
        Array.from({ length: 6 }).map((_, c) => (
          <circle key={`${r}-${c}`} cx={10 + c * 20} cy={10 + r * 20} r="2.6" fill="currentColor" />
        )),
      )}
    </svg>
  )
}

export function CurveShape({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 200"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <path
        d="M0 160 C 80 40, 220 40, 300 160"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M0 190 C 80 70, 220 70, 300 190"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  )
}

/** A soft solid blob/circle used as a background accent. */
export function BlobCircle({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none select-none rounded-full', className)}
    />
  )
}
