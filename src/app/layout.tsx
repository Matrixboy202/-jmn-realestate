import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'جمن العقارية | منصة العقارات الشاملة',
  description: 'منصة جمن العقارية الشاملة - ابحث عن عقارك المثالي',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen bg-jmn-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
