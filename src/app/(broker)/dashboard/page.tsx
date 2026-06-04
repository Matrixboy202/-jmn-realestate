'use client'
import Link from 'next/link'
import { TrendingUp, Building2, Eye, Users, Plus, Bell, ArrowUpRight, MoreVertical, CheckCircle, Clock } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import { formatPrice } from '@/lib/utils'

const stats = [
  { label: 'إجمالي المبيعات', value: formatPrice(1850000), change: '+12%', up: true, icon: TrendingUp, color: 'bg-blue-50 text-blue-700' },
  { label: 'العقارات النشطة', value: '24', change: '+3', up: true, icon: Building2, color: 'bg-purple-50 text-purple-700' },
  { label: 'المشاهدات', value: '1,240', change: '+8%', up: true, icon: Eye, color: 'bg-amber-50 text-amber-700' },
  { label: 'العملاء', value: '38', change: '+5', up: true, icon: Users, color: 'bg-green-50 text-green-700' },
]

const recentListings = [
  { id: '1', title: 'فيلا حي النرجس', price: 2800000, status: 'available', views: 142, type: 'villa' },
  { id: '2', title: 'شقة العليا 3 غرف', price: 8500, status: 'rented', views: 89, type: 'apartment' },
  { id: '3', title: 'مكتب تجاري جدة', price: 45000, status: 'pending', views: 67, type: 'office' },
]

const inspections = [
  { client: 'عبدالله السالم', property: 'فيلا النرجس', time: 'اليوم 10:00 ص', status: 'confirmed' },
  { client: 'سارة العمري', property: 'شقة العليا', time: 'غداً 2:00 م', status: 'pending' },
  { client: 'محمد الغامدي', property: 'مكتب جدة', time: 'الخميس 11:00 ص', status: 'confirmed' },
]

export default function BrokerDashboardPage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Header */}
      <header className="bg-jmn-primary px-4 pt-12 pb-5">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" inverted />
          <div className="flex items-center gap-3">
            <Link href="/broker/notifications" className="relative">
              <Bell className="w-5 h-5 text-white/80" />
              <span className="absolute -top-1 -end-1 w-3.5 h-3.5 bg-jmn-secondary rounded-full text-[8px] text-white flex items-center justify-center font-bold">5</span>
            </Link>
            <Link href="/broker/profile">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">و</span>
              </div>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/60 text-xs">لوحة تحكم الوسيط</p>
            <h2 className="font-serif text-lg font-semibold text-white">أحمد الزهراني</h2>
          </div>
          <span className="bg-green-500/20 text-green-300 text-xs font-semibold px-2 py-1 rounded-full border border-green-500/30">
            وسيط معتمد ✓
          </span>
        </div>
      </header>

      <div className="px-4 py-5 space-y-6">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ label, value, change, up, icon: Icon, color }) => (
            <div key={label} className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
              <div className="flex items-start justify-between">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${up ? 'text-green-600' : 'text-red-500'}`}>
                  <ArrowUpRight className={`w-3 h-3 ${!up && 'rotate-180'}`} />
                  {change}
                </span>
              </div>
              <p className="font-serif font-bold text-lg text-jmn-on-surface mt-2">{value}</p>
              <p className="text-xs text-jmn-outline">{label}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div>
          <h3 className="font-serif font-semibold text-jmn-on-surface mb-3">إجراءات سريعة</h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Plus, label: 'إضافة عقار', href: '/broker/properties/add', color: 'bg-jmn-primary text-white' },
              { icon: Users, label: 'العملاء', href: '/broker/clients', color: 'bg-green-100 text-green-700' },
              { icon: TrendingUp, label: 'الإحصائيات', href: '/broker/analytics', color: 'bg-amber-100 text-amber-700' },
            ].map(({ icon: Icon, label, href, color }) => (
              <Link key={href} href={href}
                className="flex flex-col items-center gap-2 p-3 bg-jmn-surface-lowest rounded-xl shadow-card hover:shadow-card-hover transition-shadow">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-jmn-on-surface">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent listings */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">آخر العقارات</h3>
            <Link href="/broker/properties" className="text-jmn-secondary text-xs font-medium">عرض الكل</Link>
          </div>
          <div className="space-y-2">
            {recentListings.map(l => (
              <div key={l.id} className="bg-jmn-surface-lowest rounded-xl p-3 shadow-card flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-jmn-surface-container flex items-center justify-center text-jmn-primary-container flex-shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-jmn-on-surface truncate">{l.title}</p>
                  <p className="text-xs text-jmn-outline">{formatPrice(l.price)} • {l.views} مشاهدة</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                  l.status === 'available' ? 'bg-green-100 text-green-700' :
                  l.status === 'rented' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {l.status === 'available' ? 'متاح' : l.status === 'rented' ? 'مؤجر' : 'قيد المراجعة'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming inspections */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">المعاينات القادمة</h3>
            <Link href="/broker/bookings" className="text-jmn-secondary text-xs font-medium">الكل</Link>
          </div>
          <div className="space-y-2">
            {inspections.map((ins, i) => (
              <div key={i} className="bg-jmn-surface-lowest rounded-xl p-3 shadow-card flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  ins.status === 'confirmed' ? 'bg-green-100' : 'bg-amber-100'
                }`}>
                  {ins.status === 'confirmed'
                    ? <CheckCircle className="w-4 h-4 text-green-600" />
                    : <Clock className="w-4 h-4 text-amber-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-jmn-on-surface">{ins.client}</p>
                  <p className="text-xs text-jmn-outline truncate">{ins.property} • {ins.time}</p>
                </div>
                <button className="text-jmn-outline hover:text-jmn-on-surface">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
