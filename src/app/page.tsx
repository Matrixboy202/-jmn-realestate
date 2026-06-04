'use client'
import Link from 'next/link'
import Logo from '@/components/shared/Logo'
import Button from '@/components/ui/Button'

export default function SplashPage() {
  return (
    <div className="min-h-screen bg-jmn-primary-container flex flex-col">
      {/* Hero background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-jmn-primary-container via-jmn-primary-container/95 to-jmn-primary" />
        {/* Decorative gold circles */}
        <div className="absolute top-1/4 -end-16 w-64 h-64 rounded-full bg-jmn-secondary/10 blur-3xl" />
        <div className="absolute bottom-1/3 -start-16 w-48 h-48 rounded-full bg-jmn-secondary/10 blur-3xl" />
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-between px-6 py-12">
        {/* Logo section */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
          <Logo size="lg" inverted />
          <div className="mt-4">
            <h1 className="font-serif text-3xl font-bold text-white leading-tight">
              منصة جمن العقارية
            </h1>
            <p className="mt-2 text-white/70 font-sans text-base leading-relaxed max-w-xs mx-auto">
              ابحث، استثمر، وأدر عقاراتك بكل سهولة واحترافية
            </p>
          </div>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {['بيع وإيجار', 'وسطاء معتمدون', 'استثمار عقاري', 'جولة افتراضية'].map((f) => (
              <span key={f} className="bg-white/10 text-white/80 text-xs font-medium px-3 py-1 rounded-full">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* CTA section */}
        <div className="w-full max-w-sm space-y-3">
          <Link href="/login" className="block">
            <Button variant="primary" fullWidth size="lg"
              className="bg-jmn-secondary hover:bg-jmn-secondary/90 text-white rounded-lg">
              تسجيل الدخول
            </Button>
          </Link>
          <Link href="/register" className="block">
            <Button variant="ghost" fullWidth size="lg"
              className="border border-white/30 text-white hover:bg-white/10 rounded-lg">
              إنشاء حساب جديد
            </Button>
          </Link>
          <p className="text-center text-white/50 text-xs mt-2">
            بالمتابعة، أنت توافق على{' '}
            <Link href="/terms" className="text-jmn-secondary-container underline underline-offset-2">
              شروط الاستخدام
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
