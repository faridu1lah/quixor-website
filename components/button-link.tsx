import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonLinkVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all outline-none focus-visible:ring-4 focus-visible:ring-gold/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[1.15em] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        gold: 'bg-gold text-gold-foreground shadow-sm hover:brightness-105 hover:-translate-y-0.5',
        navy: 'bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5',
        outline:
          'border border-border bg-background text-foreground hover:border-primary hover:text-primary',
        outlineLight:
          'border border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10',
        ghost: 'text-primary hover:text-primary/70',
      },
      size: {
        default: 'h-11 px-6 text-sm',
        lg: 'h-13 px-8 text-base',
        sm: 'h-9 px-4 text-sm',
      },
    },
    defaultVariants: {
      variant: 'gold',
      size: 'default',
    },
  },
)

type ButtonLinkProps = React.ComponentProps<typeof Link> &
  VariantProps<typeof buttonLinkVariants>

export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(buttonLinkVariants({ variant, size, className }))} {...props} />
  )
}

export { buttonLinkVariants }
