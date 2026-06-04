'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Phone, ArrowRight } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function ForgotPasswordPage() {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col px-6 py-10">
      <Link href="/login" className="flex items-center gap-1 text-jmn-outline mb-6 hover:text-jmn-on-surface w-fit">
        <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
        <span className="text-sm">تسجيل الدخول</span>
      </Link>

      <div className="flex justify-center mb-10">
        <Logo size="md" />
      </div>

      {!sent ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">نسيت كلمة المرور؟</h1>
            <p className="mt-2 text-jmn-outline text-sm leading-relaxed">
              أدخل رقم جوالك وسنرسل لك رمز التحقق لإعادة تعيين كلمة المرور
            </p>
          </div>
          <Input label="رقم الجوال" type="tel" placeholder="05xxxxxxxx"
            value={phone} onChange={e => setPhone(e.target.value)}
            icon={<Phone className="w-4 h-4" />} required />
          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="rounded-lg">
            إرسال رمز التحقق
          </Button>
        </form>
      ) : (
        <div className="text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-jmn-on-surface">تم الإرسال!</h2>
            <p className="mt-2 text-jmn-outline text-sm">تحقق من رسائل جوالك وأدخل الرمز</p>
          </div>
          <Link href="/verify-otp">
            <Button variant="primary" fullWidth size="lg" className="rounded-lg">
              أدخل الرمز
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
