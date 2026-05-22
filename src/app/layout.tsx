import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'JMN Real Estate',
  description: 'JMN Real Estate - Find your dream property',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
