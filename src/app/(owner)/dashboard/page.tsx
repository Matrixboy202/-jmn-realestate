'use client'
import Link from 'next/link'
import { TrendingUp, Building2, Wallet, FileText, Plus, ArrowUpRight } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import Badge from '@/components/ui/Badge'
import { formatPrice } from '@/lib/utils'

const stats = [
  { label: 'إجمالي العقارات', value: '8', icon: Building2, color: 'bg-purple-50 text-purple-700' },
  { label: 'الإيرادات الشهرية', value: formatPrice(42500), icon: Wallet, color: 'bg-green-50 text-green-700' },
  { label: 'معدل الإشغال', value: '87%', icon: TrendingUp, color: 'bg-blue-50 text-blue-700' },
  { label: 'عقود نشطة', value: '6', icon: FileText, color: 'bg-amber-50 text-amber-700' },
]

const properties = [
  { id: '1', name: 'مجمع النرجس السكني', units: 12, occupied: 10, income: 45000, status: 'active' },
  { id: '2', name: 'برج الرياض التجاري', units: 6, occupied: 5, income: 120000, status: 'active' },
  { id: '3', name: 'فيلا الشرقية', units: 1, occupied: 1, income: 8500, status: 'active' },
]

export default function OwnerDashboardPage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      <header className="bg-gradient-to-br from-gray-900 to-gray-800 px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" inverted />
          <Badge role="owner" variant="role" />
        </div>
        <h2 className="font-serif text-xl font-semibold text-white">لوحة المالك والمطور</h2>
        <p className="text-white/60 text-sm mt-0.5">إجمالي الإيرادات هذا الشهر</p>
        <p className="font-serif text-3xl font-bold text-white mt-1">{formatPrice(173500)}</p>
      </header>

      <div className="px-4 py-5 space-y-6">
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="font-serif font-bold text-lg text-jmn-on-surface">{value}</p>
              <p className="text-xs text-jmn-outline">{label}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">عقاراتي</h3>
            <Link href="/owner/properties/add">
              <button className="flex items-center gap-1 text-jmn-secondary text-xs font-medium">
                <Plus className="w-3.5 h-3.5" />
                إضافة
              </button>
            </Link>
          </div>
          <div className="space-y-3">
            {properties.map(p => (
              <Link key={p.id} href={`/owner/properties/${p.id}`}>
                <div className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card hover:shadow-card-hover transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-jmn-on-surface text-sm">{p.name}</p>
                      <p className="text-xs text-jmn-outline mt-0.5">{p.occupied}/{p.units} وحدة مشغولة</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-jmn-outline flex-shrink-0 mt-0.5" />
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-jmn-outline">معدل الإشغال</span>
                      <span className="text-xs font-semibold text-green-600">{Math.round(p.occupied / p.units * 100)}%</span>
                    </div>
                    <div className="h-1.5 bg-jmn-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{ width: `${p.occupied / p.units * 100}%` }} />
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-jmn-secondary mt-3">
                    {formatPrice(p.income)} <span className="text-xs font-normal text-jmn-outline">/شهر</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
