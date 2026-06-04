'use client'
import { cn } from '@/lib/utils'

interface LogoProps {
  variant?: string
  size?: 'sm' | 'md' | 'lg'
  inverted?: boolean
  className?: string
}

export default function Logo({ variant = 'full', size = 'md', inverted = false, className }: LogoProps) {
  const sizes = { sm: 28, md: 40, lg: 56 }
  const px = sizes[size]
  const textColor = inverted ? 'text-white' : 'text-jmn-primary'
  const goldColor = '#795916'
  const navyColor = inverted ? '#ffffff' : '#000000'

  const Icon = () => (
    <svg width={px} height={px} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Four petal logo: navy and gold */}
      <ellipse cx="24" cy="13" rx="7" ry="12" fill={navyColor} />
      <ellipse cx="24" cy="35" rx="7" ry="12" fill={navyColor} />
      <ellipse cx="13" cy="24" rx="12" ry="7" fill={goldColor} />
      <ellipse cx="35" cy="24" rx="12" ry="7" fill={goldColor} />
      <circle cx="24" cy="24" r="5" fill={inverted ? '#191c1e' : '#f7f9fb'} />
    </svg>
  )

  if (variant === 'icon') return (<Icon />)

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Icon />
      {variant !== 'icon' && (
        <div className="flex flex-col leading-none">
          <span className={cn('font-serif font-semibold tracking-wide', textColor,
            size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-lg')}>
            جمن
          </span>
          <span className={cn('font-sans font-medium tracking-widest uppercase',
            inverted ? 'text-white/70' : 'text-jmn-outline',
            size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-sm' : 'text-[11px]')}>
            JMN Real Estate
          </span>
        </div>
      )}
    </div>
  )
}
