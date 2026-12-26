import {cn} from '@/lib/utils'

export function Section({
                            children,
                            className,
                            containerClassName,
                        }: {
    children: React.ReactNode
    className?: string
    containerClassName?: string
}) {
    return (
        <section className={cn('py-16 sm:py-20 lg:py-24', className)}>
            <div className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', containerClassName)}>
                {children}
            </div>
        </section>
    )
}

export function Eyebrow({
                            children,
                            className,
                            variant = 'default',
                        }: {
    children: React.ReactNode
    className?: string
    variant?: 'default' | 'light'
}) {
    return (
        <div>
          <span
              className={cn(
                  'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] w-auto',
                  variant === 'light'
                      ? 'bg-primary-foreground/10 text-gold'
                      : 'bg-secondary text-primary',
                  className,
              )}
          >
              <span className="size-1.5 rounded-full bg-gold" aria-hidden="true"></span>
              {children}
          </span>
        </div>
    )
}

export function SectionHeading({
                                   eyebrow,
                                   title,
                                   description,
                                   align = 'left',
                                   variant = 'default',
                                   light = false,
                                   className,
                               }: {
    eyebrow?: string
    title: React.ReactNode
    description?: React.ReactNode
    align?: 'left' | 'center'
    variant?: 'default' | 'light'
    light?: boolean
    className?: string
}) {
    const isLight = light || variant === 'light'
    return (
        <div
            className={cn(
                'flex flex-col gap-4',
                align === 'center' && 'items-center text-center',
                className,
            )}
        >
            {eyebrow && <Eyebrow variant={isLight ? 'light' : 'default'}>{eyebrow}</Eyebrow>}
            <h2
                className={cn(
                    'max-w-2xl text-pretty text-3xl font-bold sm:text-4xl',
                    isLight ? 'text-primary-foreground' : 'text-foreground',
                )}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        'max-w-2xl text-pretty text-base leading-relaxed sm:text-lg',
                        isLight ? 'text-primary-foreground/70' : 'text-muted-foreground',
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    )
}
