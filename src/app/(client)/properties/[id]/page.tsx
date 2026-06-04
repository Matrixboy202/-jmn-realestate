'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Heart, Share2, MapPin, BedDouble, Bath, Maximize2, Phone, MessageCircle, Calendar, Shield, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatPrice } from '@/lib/utils'

const PROPERTY = {
  id: '1', titleAr: 'فيلا فاخرة في حي النرجس', price: 2800000, priceUnit: 'total' as const,
  type: 'villa' as const, purpose: 'sale' as const, area: 450, bedrooms: 5, bathrooms: 6,
  floor: 'أرضي + أول', age: '3 سنوات', location: { city: 'الرياض', district: 'حي النرجس', address: 'شارع التخصصي، حي النرجس' },
  images: [
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80',
  ],
  description: 'فيلا فاخرة بتصميم معماري متميز في قلب حي النرجس الراقي. تتميز بمساحات واسعة وتشطيبات عالية الجودة مع إطلالة رائعة على الحديقة الخاصة.',
  features: ['مسبح خاص', 'مجلس كبير', 'غرفة خادمة', 'مطبخ مجهز', 'موقف سيارتين', 'حديقة'],
  broker: { name: 'أحمد الزهراني', phone: '+966501234567', avatar: '' },
  isExclusive: true,
}

export default function PropertyDetailPage() {
  const [activeImage, setActiveImage] = useState(0)
  const [saved, setSaved] = useState(false)

  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Image gallery */}
      <div className="relative">
        <div className="relative aspect-[4/3] bg-jmn-surface-container overflow-hidden">
          <img src={PROPERTY.images[activeImage]} alt={PROPERTY.titleAr}
            className="w-full h-full object-cover" />

          {/* Nav arrows */}
          {PROPERTY.images.length > 1 && (
            <>
              <button onClick={() => setActiveImage(p => (p - 1 + PROPERTY.images.length) % PROPERTY.images.length)}
                className="absolute start-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button onClick={() => setActiveImage(p => (p + 1) % PROPERTY.images.length)}
                className="absolute end-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </>
          )}

          {/* Overlay actions */}
          <div className="absolute top-4 inset-x-0 flex items-center justify-between px-4">
            <Link href="/properties" className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
              <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
            </Link>
            <div className="flex gap-2">
              <button className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                <Share2 className="w-4 h-4" />
              </button>
              <button onClick={() => setSaved(!saved)}
                className="w-9 h-9 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Heart className={`w-4 h-4 ${saved ? 'text-red-400 fill-red-400' : 'text-white'}`} />
              </button>
            </div>
          </div>

          {/* Image counter */}
          <div className="absolute bottom-3 end-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
            {activeImage + 1}/{PROPERTY.images.length}
          </div>

          {PROPERTY.isExclusive && (
            <div className="absolute bottom-3 start-3 bg-jmn-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
              حصري
            </div>
          )}
        </div>

        {/* Thumbnail strip */}
        <div className="flex gap-2 px-4 py-2 overflow-x-auto scrollbar-hide bg-jmn-surface-lowest">
          {PROPERTY.images.map((img, i) => (
            <button key={i} onClick={() => setActiveImage(i)}
              className={`flex-shrink-0 w-14 h-14 rounded overflow-hidden border-2 transition-colors ${
                i === activeImage ? 'border-jmn-secondary' : 'border-transparent'
              }`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4 space-y-5">
        {/* Title & price */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="font-serif text-xl font-semibold text-jmn-on-surface leading-snug flex-1">
              {PROPERTY.titleAr}
            </h1>
            <span className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${
              PROPERTY.purpose === 'sale' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
            }`}>
              {PROPERTY.purpose === 'sale' ? 'للبيع' : 'للإيجار'}
            </span>
          </div>
          <p className="font-serif text-2xl font-bold text-jmn-primary mt-2">
            {formatPrice(PROPERTY.price)}
          </p>
          <div className="flex items-center gap-1 mt-1 text-jmn-outline text-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>{PROPERTY.location.address}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: BedDouble, label: 'غرف', value: PROPERTY.bedrooms },
            { icon: Bath, label: 'حمامات', value: PROPERTY.bathrooms },
            { icon: Maximize2, label: 'المساحة', value: `${PROPERTY.area} م²` },
            { icon: Shield, label: 'العمر', value: PROPERTY.age },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-jmn-surface-lowest rounded-lg p-3 text-center shadow-card">
              <Icon className="w-4 h-4 text-jmn-secondary mx-auto mb-1" />
              <p className="font-semibold text-sm text-jmn-on-surface">{value}</p>
              <p className="text-[10px] text-jmn-outline">{label}</p>
            </div>
          ))}
        </div>

        {/* Description */}
        <div>
          <h2 className="font-serif font-semibold text-jmn-on-surface mb-2">وصف العقار</h2>
          <p className="text-jmn-on-surface-variant text-sm leading-relaxed">{PROPERTY.description}</p>
        </div>

        {/* Features */}
        <div>
          <h2 className="font-serif font-semibold text-jmn-on-surface mb-3">المميزات والخدمات</h2>
          <div className="flex flex-wrap gap-2">
            {PROPERTY.features.map(f => (
              <span key={f} className="bg-jmn-surface-container text-jmn-on-surface-variant text-xs px-3 py-1.5 rounded-full">
                ✓ {f}
              </span>
            ))}
          </div>
        </div>

        {/* Broker card */}
        <div className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
          <p className="text-xs text-jmn-outline mb-3">الوسيط العقاري</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-jmn-primary-container flex items-center justify-center">
              <span className="text-jmn-on-primary-container font-bold text-lg">أ</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-jmn-on-surface">{PROPERTY.broker.name}</p>
              <p className="text-xs text-jmn-outline">وسيط معتمد • جمن العقارية</p>
            </div>
            <div className="flex gap-2">
              <a href={`tel:${PROPERTY.broker.phone}`}
                className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                <Phone className="w-4 h-4" />
              </a>
              <a href={`https://wa.me/${PROPERTY.broker.phone.replace('+', '')}`} target="_blank"
                className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="sticky bottom-0 bg-jmn-surface-lowest border-t border-jmn-outline-variant px-4 py-3 flex gap-3">
        <Button variant="secondary" size="md" className="flex-1 flex items-center gap-2">
          <Phone className="w-4 h-4" />
          اتصل
        </Button>
        <Link href={`/bookings?property=${PROPERTY.id}`} className="flex-1">
          <Button variant="primary" size="md" fullWidth className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            حجز معاينة
          </Button>
        </Link>
      </div>
    </div>
  )
}
