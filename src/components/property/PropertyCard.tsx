import { BedDouble, Bath, Maximize2, MapPin } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import type { Property } from '@/lib/types'
import Link from 'next/link'

interface PropertyCardProps {
  property: Property
  compact?: boolean
}

export default function PropertyCard({ property, compact = false }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="block">
      <div className="bg-jmn-surface-lowest rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden group">
        {/* Image */}
        <div className="relative aspect-[16/9] bg-jmn-surface-container overflow-hidden">
          {property.images[0] ? (
            <img
              src={property.images[0]}
              alt={property.titleAr}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-jmn-outline">
              <Maximize2 className="w-8 h-8" />
            </div>
          )}
          {/* Labels */}
          <div className="absolute top-2 start-2 flex gap-1">
            {property.isExclusive && (
              <span className="bg-jmn-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                حصري
              </span>
            )}
            {property.isFeatured && (
              <span className="bg-jmn-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                مميز
              </span>
            )}
          </div>
          <div className="absolute top-2 end-2">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              property.purpose === 'sale' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'
            }`}>
              {property.purpose === 'sale' ? 'للبيع' : 'للإيجار'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-3">
          <p className="font-serif font-semibold text-jmn-primary text-base leading-snug line-clamp-1">
            {formatPrice(property.price)}
            {property.priceUnit === 'monthly' && <span className="text-xs font-sans text-jmn-outline">/شهر</span>}
            {property.priceUnit === 'yearly' && <span className="text-xs font-sans text-jmn-outline">/سنة</span>}
          </p>
          <p className="text-jmn-on-surface font-medium text-sm mt-0.5 line-clamp-1">{property.titleAr}</p>
          <div className="flex items-center gap-1 mt-1 text-jmn-outline text-xs">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span className="line-clamp-1">{property.location.district}، {property.location.city}</span>
          </div>
          {!compact && (
            <div className="flex items-center gap-3 mt-2 pt-2 border-t border-jmn-outline-variant text-jmn-on-surface-variant text-xs">
              {property.bedrooms != null && (
                <span className="flex items-center gap-1"><BedDouble className="w-3.5 h-3.5" />{property.bedrooms} غرف</span>
              )}
              {property.bathrooms != null && (
                <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{property.bathrooms} حمام</span>
              )}
              <span className="flex items-center gap-1"><Maximize2 className="w-3.5 h-3.5" />{property.area} م²</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
