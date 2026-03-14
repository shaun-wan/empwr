'use client'

import CircleAlertIcon from '@/components/icons/CircleAlertIcon'
import Typography from '@/components/ui/typography'
import clsx from 'clsx'
import { useId } from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  helperText?: string
  error?: boolean
}

export default function Input({
  label,
  helperText,
  error = false,
  disabled = false,
  className,
  ...props
}: InputProps) {
  const id = useId()

  return (
    <div className="w-full">
      <div className="relative">
        <input
          id={id}
          disabled={disabled}
          placeholder=" "
          className={clsx(
            'peer w-full rounded-[4px] border bg-transparent px-4 pt-4 pb-3 text-base font-normal transition-all outline-none',
            error && 'pr-11',
            error ? 'border-error focus:border-error' : 'border-gray-400 focus:border-white',
            disabled && 'cursor-not-allowed bg-gray-100 text-gray-400',
            className,
          )}
          {...props}
        />

        {error && (
          <div className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2">
            <CircleAlertIcon className="fill-error h-5 w-5" />
          </div>
        )}

        <label
          htmlFor={id}
          className={clsx(
            'absolute top-1.5 left-2.5 z-20 origin-left -translate-y-4 scale-75 transform',
            'px-1 transition-all duration-200',
            'peer-placeholder-shown:top-3.5 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100',
            'peer-focus:top-1.5 peer-focus:-translate-y-4 peer-focus:scale-75',
            'bg-background',
            error
              ? 'text-error peer-focus:text-error'
              : 'peer-placeholder-shown:text-gray-500 peer-focus:text-white',
            disabled && 'bg-gray-100 text-gray-400',
          )}
        >
          {label}
        </label>
      </div>

      {helperText && (
        <Typography
          variant="bodySm"
          className={clsx('mt-1', error ? 'text-error' : 'text-gray-400 hover:text-white')}
        >
          {helperText}
        </Typography>
      )}
    </div>
  )
}
