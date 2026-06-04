import { cn } from '@/lib/utils'
import type { UserRole } from '@/lib/types'

const roleLabels: Record<UserRole, string> = {
  client: 'عميل',
  broker: 'وسيط',
  owner: 'مالك',
  investor: 'مستثمر',
  admin: 'مدير',
  employee: 'موظف',
}

const roleStyles: Record<UserRole, string> = {
  client: 'bg-jmn-surface-container text-jmn-primary-container',
  broker: 'bg-green-100 text-green-800',
  owner: 'bg-gray-800 text-white',
  investor: 'bg-jmn-primary-container text-jmn-secondary-container',
  admin: 'bg-jmn-primary text-white',
  employee: 'bg-blue-100 text-blue-800',
}

interface BadgeProps {
  role?: UserRole
  label?: string
  variant?: 'role' | 'success' | 'warning' | 'error' | 'info' | 'gold'
  className?: string
}

export default function Badge({ role, label, variant, className }: BadgeProps) {
  const variantStyles = {
    success: 'bg-green-100 text-green-800',
    warning: 'bg-amber-100 text-amber-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    gold: 'bg-jmn-secondary-container text-jmn-on-secondary-container',
    role: role ? roleStyles[role] : '',
  }

  const text = role ? (label ?? roleLabels[role]) : label

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
      variant === 'role' && role ? roleStyles[role] : variantStyles[variant ?? 'info'],
      className
    )}>
      {text}
    </span>
  )
}
