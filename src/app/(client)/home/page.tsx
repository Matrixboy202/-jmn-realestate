'use client'
import Link from 'next/link'
import { Bell, Search, MapPin, TrendingUp, Star, ArrowLeft, Home, Building2, Warehouse, Leaf } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import PropertyCard from '@/components/property/PropertyCard'
import type { Property } from '@/lib/types'

const FEATURED: Property[] = [
  { id: '1', title: 'Luxury Villa', titleAr: 'فيلا فاخرة في حي النرجس', price: 2800000, priceUnit: 'total', type: 'villa', purpose: 'sale', area: 450, bedrooms: 5, bathrooms: 6, location: { city: 'الرياض', district: 'حي النرجس' }, images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80'], isExclusive: true, isFeatured: true, status: 'available', createdAt: '2026-01-01' },
  { id: '2', title: 'Modern Apartment', titleAr: 'شقة عصرية في العليا', price: 8500, priceUnit: 'monthly', type: 'apartment', purpose: 'rent', area: 130, bedrooms: 3, bathrooms: 2, location: { city: 'الرياض', district: 'العليا' }, images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80'], status: 'available', createdAt: '2026-01-02' },
  { id: '3', title: 'Office Space', titleAr: 'مكتب تجاري متميز', price: 45000, priceUnit: 'yearly', type: 'office', purpose: 'rent', area: 200, location: { city: 'جدة', district: 'الروضة' }, images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'], status: 'available', createdAt: '2026-01-03' },
]

const categories = [
  { icon: Home, label: 'شقق', href: '/properties/search?type=apartment', color: 'bg-blue-50 text-blue-700' },
  { icon: Building2, label: 'فلل', href: '/properties/search?type=villa', color: 'bg-purple-50 text-purple-700' },
  { icon: Warehouse, label: 'مكاتب', href: '/properties/search?type=office', color: 'bg-amber-50 text-amber-700' },
  { icon: Leaf, label: 'أراضي', href: '/properties/search?type=land', color: 'bg-green-50 text-green-700' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Header */}
      <header className="bg-jmn-primary px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" inverted />
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="relative">
              <Bell className="w-5 h-5 text-white/80" />
              <span className="absolute -top-1 -end-1 w-3.5 h-3.5 bg-jmn-secondary rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</span>
            </Link>
            <Link href="/profile">
              <div className="w-8 h-8 rounded-full bg-jmn-secondary flex items-center justify-center">
                <span className="text-white text-xs font-bold">م</span>
              </div>
            </Link>
          </div>
        </div>
        <p className="text-white/60 text-sm">مرحباً،</p>
        <h2 className="font-serif text-xl font-semibold text-white">محمد أحمد 👋</h2>

        {/* Search bar */}
        <Link href="/properties/search" className="block mt-4">
          <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-md">
            <Search className="w-4 h-4 text-jmn-outline flex-shrink-0" />
            <span className="text-jmn-outline text-sm">ابحث عن عقارك المثالي...</span>
          </div>
        </Link>
      </header>

      <div className="px-4 py-5 space-y-6">
        {/* Location filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الخبر'].map((city, i) => (
            <button key={city} className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              i === 0 ? 'bg-jmn-primary text-white' : 'bg-jmn-surface-lowest border border-jmn-outline-variant text-jmn-on-surface-variant hover:border-jmn-primary'
            }`}>
              <MapPin className="w-3 h-3" />
              {city}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">تصفح حسب النوع</h3>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {categories.map(({ icon: Icon, label, href, color }) => (
              <Link key={label} href={href}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-jmn-surface-lowest shadow-card hover:shadow-card-hover transition-shadow">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-medium text-jmn-on-surface">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured properties */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">عقارات مميزة</h3>
            <Link href="/properties" className="flex items-center gap-1 text-jmn-secondary text-sm font-medium">
              عرض الكل <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            </Link>
          </div>
          <div className="space-y-3">
            {FEATURED.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        </div>

        {/* Investment CTA */}
        <div className="bg-jmn-primary-container rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp className="w-4 h-4 text-jmn-secondary" />
              <span className="text-jmn-secondary text-xs font-bold uppercase tracking-wider">استثمار عقاري</span>
            </div>
            <p className="font-serif text-white font-semibold text-base leading-snug">
              ابدأ رحلتك<br />الاستثمارية اليوم
            </p>
            <p className="text-white/60 text-xs mt-1">عوائد سنوية تصل إلى 12%</p>
          </div>
          <Link href="/investor/dashboard"
            className="bg-jmn-secondary text-white text-xs font-bold px-4 py-2 rounded-lg whitespace-nowrap">
            اكتشف الآن
          </Link>
        </div>

        {/* Recent search */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">عمليات البحث الأخيرة</h3>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {['شقق الرياض', 'فلل جدة', 'مكاتب تجارية', 'أراضي الدمام'].map(q => (
              <Link key={q} href={`/properties/search?q=${q}`}
                className="flex-shrink-0 flex items-center gap-1.5 bg-jmn-surface-lowest border border-jmn-outline-variant rounded-full px-3 py-1.5 text-xs text-jmn-on-surface-variant hover:border-jmn-primary transition-colors">
                <Star className="w-3 h-3" />
                {q}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
