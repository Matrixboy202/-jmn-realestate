'use client'
import Link from 'next/link'
import { ChevronLeft, User, Shield, Bell, Wallet, FileText, HelpCircle, LogOut, Star, Settings } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const menuItems = [
  { icon: User, label: 'بيانات الحساب', href: '/profile/edit', desc: 'الاسم، الجوال، البريد' },
  { icon: Shield, label: 'الأمان والخصوصية', href: '/profile/security', desc: 'كلمة المرور، التحقق بخطوتين' },
  { icon: Bell, label: 'إعدادات التنبيهات', href: '/profile/notifications', desc: 'تخصيص الإشعارات' },
  { icon: Wallet, label: 'المحفظة الرقمية', href: '/wallet', desc: 'الرصيد والمعاملات' },
  { icon: FileText, label: 'وثائقي القانونية', href: '/documents', desc: 'العقود والمستندات' },
  { icon: Star, label: 'باقة الاشتراك', href: '/subscriptions', desc: 'الباقة الحالية: مجاني' },
  { icon: Settings, label: 'إعدادات التطبيق', href: '/settings', desc: 'اللغة، المظهر' },
  { icon: HelpCircle, label: 'الدعم والمساعدة', href: '/support', desc: 'تواصل معنا' },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Hero */}
      <div className="bg-gradient-to-b from-jmn-primary-container to-jmn-primary px-4 pt-12 pb-10">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-jmn-secondary-container flex items-center justify-center border-4 border-white/20">
              <span className="font-serif text-3xl font-bold text-jmn-secondary">م</span>
            </div>
            <span className="absolute bottom-0 end-0 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
          </div>
          <h2 className="font-serif text-xl font-semibold text-white mt-3">محمد أحمد السلمي</h2>
          <p className="text-white/60 text-sm">+966 50 123 4567</p>
          <div className="mt-2">
            <Badge role="client" variant="role" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[
            { label: 'عقارات محفوظة', value: '12' },
            { label: 'معاينات محجوزة', value: '3' },
            { label: 'طلبات نشطة', value: '2' },
          ].map(s => (
            <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
              <p className="font-serif text-2xl font-bold text-white">{s.value}</p>
              <p className="text-white/60 text-[10px] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 py-4 space-y-2">
        {menuItems.map(({ icon: Icon, label, href, desc }) => (
          <Link key={href} href={href}
            className="flex items-center gap-3 bg-jmn-surface-lowest rounded-xl p-4 shadow-card hover:shadow-card-hover transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-jmn-surface-container flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-jmn-primary-container" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-jmn-on-surface text-sm">{label}</p>
              <p className="text-xs text-jmn-outline mt-0.5">{desc}</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-jmn-outline rtl:rotate-180" />
          </Link>
        ))}

        <button className="w-full flex items-center gap-3 bg-red-50 rounded-xl p-4 mt-4 hover:bg-red-100 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-600" />
          </div>
          <span className="text-red-600 font-medium text-sm">تسجيل الخروج</span>
        </button>
      </div>

      <p className="text-center text-xs text-jmn-outline py-4">جمن العقارية © 2026 — الإصدار 1.0.0</p>
    </div>
  )
}
