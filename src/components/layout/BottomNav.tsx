'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Heart, MessageCircle, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/home', icon: Home, label: 'الرئيسية' },
  { href: '/properties/search', icon: Search, label: 'بحث' },
  { href: '/favorites', icon: Heart, label: 'المفضلة' },
  { href: '/messages', icon: MessageCircle, label: 'رسائل' },
  { href: '/profile', icon: User, label: 'حسابي' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-jmn-surface-lowest border-t border-jmn-outline-variant safe-area-pb">
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-0.5 py-2 px-3 rounded-lg transition-colors duration-150',
                active ? 'text-jmn-primary' : 'text-jmn-outline hover:text-jmn-on-surface-variant'
              )}
            >
              <Icon className={cn('w-5 h-5', active && 'stroke-[2.5]')} />
              <span className="text-[10px] font-semibold">{label}</span>
              {active && <span className="absolute bottom-1 w-1 h-1 rounded-full bg-jmn-secondary" />}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
