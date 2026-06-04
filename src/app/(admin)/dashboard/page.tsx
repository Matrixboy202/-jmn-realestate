'use client'
import Link from 'next/link'
import { Users, Building2, TrendingUp, AlertTriangle, Bell, Settings, FileText, Shield, BarChart2, ChevronLeft, CheckCircle, Clock, XCircle } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import { formatPrice } from '@/lib/utils'

const kpis = [
  { label: 'إجمالي المستخدمين', value: '4,821', change: '+124 هذا الأسبوع', icon: Users, color: 'text-blue-600 bg-blue-50' },
  { label: 'العقارات النشطة', value: '1,204', change: '+38 هذا الشهر', icon: Building2, color: 'text-purple-600 bg-purple-50' },
  { label: 'إجمالي الإيرادات', value: formatPrice(892000), change: '+18% مقارنة بالشهر الماضي', icon: TrendingUp, color: 'text-green-600 bg-green-50' },
  { label: 'بلاغات معلقة', value: '7', change: 'تحتاج مراجعة', icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
]

const pendingRequests = [
  { name: 'خالد المطيري', type: 'تسجيل وسيط', time: 'منذ 2 ساعة', status: 'pending' },
  { name: 'شركة الأفق العقارية', type: 'تسجيل مطور', time: 'منذ 5 ساعات', status: 'pending' },
  { name: 'نورة الشمري', type: 'توثيق هوية', time: 'منذ 1 يوم', status: 'pending' },
]

const sideNav = [
  { icon: BarChart2, label: 'لوحة التحكم', href: '/admin/dashboard', active: true },
  { icon: Users, label: 'إدارة المستخدمين', href: '/admin/users' },
  { icon: Building2, label: 'إدارة العقارات', href: '/admin/properties' },
  { icon: FileText, label: 'التقارير المالية', href: '/admin/reports' },
  { icon: Bell, label: 'التنبيهات', href: '/admin/notifications' },
  { icon: Shield, label: 'سجل النشاطات', href: '/admin/activity' },
  { icon: Settings, label: 'الإعدادات', href: '/admin/settings' },
]

export default function AdminDashboardPage() {
  return (
    <div className="flex min-h-screen bg-jmn-surface-container">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex flex-col w-60 bg-jmn-primary-container min-h-screen">
        <div className="p-5 border-b border-white/10">
          <Logo size="sm" inverted />
        </div>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {sideNav.map(({ icon: Icon, label, href, active }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm ${
                active ? 'bg-jmn-secondary text-white font-semibold' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-jmn-secondary flex items-center justify-center">
              <span className="text-white text-xs font-bold">م</span>
            </div>
            <div>
              <p className="text-white text-xs font-semibold">المدير العام</p>
              <p className="text-white/50 text-[10px]">admin@jmn.sa</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {/* Mobile header */}
        <header className="md:hidden bg-jmn-primary-container px-4 pt-12 pb-4 flex items-center justify-between">
          <Logo size="sm" inverted />
          <Bell className="w-5 h-5 text-white/80" />
        </header>

        <div className="p-4 md:p-6 space-y-6">
          <div>
            <h1 className="font-serif text-xl md:text-2xl font-semibold text-jmn-on-surface">لوحة التحكم الإدارية</h1>
            <p className="text-jmn-outline text-sm mt-0.5">مرحباً، آخر تسجيل دخول قبل 3 ساعات</p>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {kpis.map(({ label, value, change, icon: Icon, color }) => (
              <div key={label} className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="font-serif font-bold text-lg text-jmn-on-surface">{value}</p>
                <p className="text-xs text-jmn-outline mt-0.5 leading-snug">{label}</p>
                <p className="text-[10px] text-green-600 font-medium mt-1">{change}</p>
              </div>
            ))}
          </div>

          {/* Pending requests */}
          <div className="bg-jmn-surface-lowest rounded-xl shadow-card">
            <div className="flex items-center justify-between p-4 border-b border-jmn-outline-variant">
              <h3 className="font-serif font-semibold text-jmn-on-surface">طلبات معلقة</h3>
              <Link href="/admin/requests" className="text-jmn-secondary text-xs font-medium flex items-center gap-1">
                عرض الكل <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
              </Link>
            </div>
            <div className="divide-y divide-jmn-outline-variant">
              {pendingRequests.map((req, i) => (
                <div key={i} className="flex items-center gap-3 p-4">
                  <div className="w-9 h-9 rounded-full bg-jmn-primary-container flex items-center justify-center flex-shrink-0">
                    <span className="text-jmn-on-primary-container text-sm font-bold">{req.name[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-jmn-on-surface">{req.name}</p>
                    <p className="text-xs text-jmn-outline">{req.type} • {req.time}</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center text-green-600 hover:bg-green-200">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center text-red-600 hover:bg-red-200">
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick nav (mobile) */}
          <div className="md:hidden grid grid-cols-3 gap-2">
            {sideNav.slice(1).map(({ icon: Icon, label, href }) => (
              <Link key={href} href={href}
                className="flex flex-col items-center gap-2 p-3 bg-jmn-surface-lowest rounded-xl shadow-card">
                <Icon className="w-5 h-5 text-jmn-primary-container" />
                <span className="text-[10px] font-medium text-jmn-on-surface text-center leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
