export type UserRole = 'client' | 'broker' | 'owner' | 'investor' | 'admin' | 'employee'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
  verified: boolean
}

export interface Property {
  id: string
  title: string
  titleAr: string
  price: number
  priceUnit: 'monthly' | 'yearly' | 'total'
  type: 'apartment' | 'villa' | 'office' | 'land' | 'warehouse'
  purpose: 'sale' | 'rent'
  area: number
  bedrooms?: number
  bathrooms?: number
  location: { city: string; district: string; lat?: number; lng?: number }
  images: string[]
  isExclusive?: boolean
  isFeatured?: boolean
  status: 'available' | 'rented' | 'sold' | 'pending'
  broker?: { name: string; avatar?: string; phone: string }
  createdAt: string
}

export interface Notification {
  id: string
  title: string
  body: string
  type: 'info' | 'warning' | 'success' | 'payment' | 'security'
  read: boolean
  createdAt: string
}
