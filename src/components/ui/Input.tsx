'use client'
import { cn } from '@/lib/utils'
import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, icon, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-widest text-jmn-on-surface-variant mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute inset-y-0 start-3 flex items-center text-jmn-outline pointer-events-none">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full border rounded bg-jmn-surface-lowest px-4 py-3 text-jmn-on-surface font-sans text-base',
            'placeholder:text-jmn-outline focus:outline-none transition-colors duration-150',
            error
              ? 'border-jmn-error focus:border-jmn-error focus:ring-1 focus:ring-jmn-error'
              : 'border-jmn-outline-variant focus:border-jmn-secondary focus:ring-1 focus:ring-jmn-secondary',
            icon && 'ps-10',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-jmn-error">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-jmn-outline">{hint}</p>}
    </div>
  )
)
Input.displayName = 'Input'
export default Input
