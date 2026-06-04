'use client'
import { useState } from 'react'
import { Search, SlidersHorizontal, MapPin, X, ChevronDown } from 'lucide-react'
import PropertyCard from '@/components/property/PropertyCard'
import type { Property } from '@/lib/types'

const PROPERTIES: Property[] = [
  { id: '1', title: 'Luxury Villa', titleAr: 'فيلا فاخرة في حي النرجس', price: 2800000, priceUnit: 'total', type: 'villa', purpose: 'sale', area: 450, bedrooms: 5, bathrooms: 6, location: { city: 'الرياض', district: 'حي النرجس' }, images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80'], isExclusive: true, status: 'available', createdAt: '2026-01-01' },
  { id: '2', title: 'Modern Apartment', titleAr: 'شقة عصرية في العليا', price: 8500, priceUnit: 'monthly', type: 'apartment', purpose: 'rent', area: 130, bedrooms: 3, bathrooms: 2, location: { city: 'الرياض', district: 'العليا' }, images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80'], status: 'available', createdAt: '2026-01-02' },
  { id: '3', title: 'Office', titleAr: 'مكتب تجاري', price: 45000, priceUnit: 'yearly', type: 'office', purpose: 'rent', area: 200, location: { city: 'جدة', district: 'الروضة' }, images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80'], status: 'available', createdAt: '2026-01-03' },
  { id: '4', title: 'Land', titleAr: 'أرض سكنية بالشرق', price: 650000, priceUnit: 'total', type: 'land', purpose: 'sale', area: 600, location: { city: 'الدمام', district: 'الشرق' }, images: [], status: 'available', createdAt: '2026-01-04' },
]

const PURPOSES = [{ label: 'الكل', value: '' }, { label: 'للبيع', value: 'sale' }, { label: 'للإيجار', value: 'rent' }]
const TYPES = [{ label: 'الكل', value: '' }, { label: 'شقق', value: 'apartment' }, { label: 'فلل', value: 'villa' }, { label: 'مكاتب', value: 'office' }, { label: 'أراضي', value: 'land' }]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [purpose, setPurpose] = useState('')
  const [type, setType] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = PROPERTIES.filter(p => {
    if (query && !p.titleAr.includes(query) && !p.location.city.includes(query) && !p.location.district.includes(query)) return false
    if (purpose && p.purpose !== purpose) return false
    if (type && p.type !== type) return false
    return true
  })

  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Search header */}
      <div className="sticky top-0 z-10 bg-jmn-surface-lowest border-b border-jmn-outline-variant px-4 py-3 space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-jmn-outline" />
            <input
              type="text"
              placeholder="ابحث بالحي، المدينة، أو نوع العقار..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-jmn-surface-container rounded-lg ps-9 pe-9 py-2.5 text-sm text-jmn-on-surface placeholder:text-jmn-outline focus:outline-none focus:ring-1 focus:ring-jmn-secondary"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute end-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-jmn-outline" />
              </button>
            )}
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            className={`p-2.5 rounded-lg border transition-colors ${showFilters ? 'bg-jmn-primary text-white border-jmn-primary' : 'border-jmn-outline-variant text-jmn-on-surface hover:bg-jmn-surface-container'}`}>
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Quick filters */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {PURPOSES.map(p => (
            <button key={p.value} onClick={() => setPurpose(p.value)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                purpose === p.value ? 'bg-jmn-primary text-white' : 'bg-jmn-surface-container text-jmn-on-surface-variant'
              }`}>
              {p.label}
            </button>
          ))}
          <div className="w-px h-4 bg-jmn-outline-variant self-center mx-1 flex-shrink-0" />
          {TYPES.map(t => (
            <button key={t.value} onClick={() => setType(t.value)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                type === t.value ? 'bg-jmn-secondary text-white' : 'bg-jmn-surface-container text-jmn-on-surface-variant'
              }`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm text-jmn-outline">
            <span className="font-semibold text-jmn-on-surface">{filtered.length}</span> نتيجة
          </p>
          <button className="flex items-center gap-1 text-sm text-jmn-on-surface-variant">
            <span>الأحدث</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {filtered.length > 0 ? (
          <div className="space-y-3">
            {filtered.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="w-10 h-10 text-jmn-outline mx-auto mb-3" />
            <p className="text-jmn-on-surface font-medium">لا توجد نتائج</p>
            <p className="text-jmn-outline text-sm mt-1">جرّب البحث بكلمات مختلفة</p>
          </div>
        )}
      </div>
    </div>
  )
}
