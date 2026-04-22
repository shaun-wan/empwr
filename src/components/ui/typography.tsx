import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { ReactNode } from 'react'

const htmlTextSemantics = {
  displayLg: 'h1',
  displayMd: 'h2',
  displaySm: 'h3',
  headlineLg: 'h4',
  headlineMd: 'h5',
  headlineSm: 'h6',
  titleLg: 'p',
  titleMd: 'p',
  titleSm: 'p',
  labelLg: 'p',
  labelMd: 'p',
  labelSm: 'p',
  bodyLg: 'p',
  bodyMd: 'p',
  bodySm: 'p',
}

export type TextProps = {
  variant?: keyof typeof htmlTextSemantics
  weight?: 'regular' | 'medium' | 'semibold' | 'bold'
  className?: string
  children?: ReactNode
}

const textStyles = cva('', {
  variants: {
    variant: {
      displayLg: 'text-[38px]/[44px] md:text-[57px]/[64px] font-normal tracking-normal',
      displayMd: 'text-[32px]/[40px] md:text-[40px]/[46px] font-normal tracking-normal',
      displaySm: 'text-[28px]/[36px] md:text-[36px]/[44px] font-normal tracking-normal',

      headlineLg: 'text-[28px]/[36px] md:text-[32px]/[40px] font-normal',
      headlineMd: 'text-[20px]/[26px] md:text-[28px]/[31px] font-normal',
      headlineSm: 'text-[18px]/[24px] md:text-[20px]/[26px] font-normal',

      titleLg: 'text-[22px]/[28px] md:text-[22px]/[28px] font-normal tracking-normal',
      titleMd: 'text-sm md:text-base font-medium tracking-normal', // 16px
      titleSm: 'text-sm md:text-sm font-medium tracking-normal', // 14px

      labelLg: 'text-sm md:text-sm font-medium tracking-normal', // 14px
      labelMd: 'text-xs md:text-xs font-medium tracking-normal', // 12px
      labelSm: 'text-[11px]/4 md:text-[11px]/4 font-medium tracking-normal', // 10px

      bodyLg: 'text-sm md:text-base font-normal tracking-normal', // 16px
      bodyMd: 'text-sm md:text-sm font-normal tracking-normal', // 14px
      bodySm: 'text-xs md:text-xs font-normal tracking-normal', // 12px
    },
    weight: {
      regular: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: {
    variant: 'bodyMd',
    weight: undefined,
  },
})

export default function Typography({
  variant = 'bodyMd',
  weight,
  className,
  children,
  ...props
}: TextProps &
  VariantProps<typeof textStyles> & {
    dangerouslySetInnerHTML?: { __html: string }
  }): React.JSX.Element {
  const HtmlTextTag = htmlTextSemantics[variant] as keyof React.JSX.IntrinsicElements

  return (
    <HtmlTextTag {...props} className={cn(textStyles({ variant, weight, className }))}>
      {children}
    </HtmlTextTag>
  )
}
