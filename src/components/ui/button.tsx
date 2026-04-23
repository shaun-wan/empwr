import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import * as React from 'react'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:bg-gray-800 disabled:text-gray-300 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-white hover:text-primary',
        outline:
          'border border-white bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        link: 'text-white underline-offset-4 hover:underline',
        ghost: 'bg-transparent text-white hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        xs: "h-8 gap-1 px-3 py-1.5 text-sm font-normal has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 md:h-10 gap-1.5 px-4 py-2.5 text-sm font-normal has-[>svg]:px-4',
        md: 'h-12 md:h-14 px-6 py-4 text-base font-normal has-[>svg]:px-6',
        lg: 'h-20 md:h-24 px-12 py-8 text-2xl font-normal has-[>svg]:px-12',
        xl: 'h-[136px] px-16 py-12 text-[32px]/10 font-normal has-[>svg]:px-16',
        icon: 'size-10',
        'icon-xs': "size-6 [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-8',
        'icon-md': 'size-10',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'md',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
