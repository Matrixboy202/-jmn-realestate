'use client'
import { useState } from 'react'
import Link from 'next/link'
import { User, Phone, Lock, Eye, EyeOff, ChevronLeft } from 'lucide-react'
import Logo from '@/components/shared/Logo'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import type { UserRole } from '@/lib/types'

const roles: { value: UserRole; label: string; desc: string; color: string }[] = [
  { value: 'client', label: 'عميل', desc: 'أبحث عن عقار للسكن أو الاستئجار', color: 'border-jmn-primary-container' },
  { value: 'broker', label: 'وسيط عقاري', desc: 'أعمل في مجال الوساطة العقارية', color: 'border-green-500' },
  { value: 'owner', label: 'مالك / مطور', desc: 'أمتلك عقارات أو مشاريع للبيع', color: 'border-gray-700' },
  { value: 'investor', label: 'مستثمر', desc: 'أبحث عن فرص استثمارية عقارية', color: 'border-red-800' },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [form, setForm] = useState({ name: '', phone: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    window.location.href = '/verify-otp'
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col">
      <div className="h-1.5 bg-gradient-to-l from-jmn-secondary via-jmn-primary-container to-jmn-primary" />

      <div className="flex-1 flex flex-col px-6 py-8">
        {step === 2 && (
          <button onClick={() => setStep(1)} className="flex items-center gap-1 text-jmn-outline mb-4 hover:text-jmn-on-surface">
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            <span className="text-sm">رجوع</span>
          </button>
        )}

        <div className="flex justify-center mb-8">
          <Logo size="md" />
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2].map(s => (
            <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${
              s === step ? 'w-8 bg-jmn-secondary' : s < step ? 'w-4 bg-jmn-primary-container' : 'w-4 bg-jmn-outline-variant'
            }`} />
          ))}
        </div>

        {step === 1 ? (
          <>
            <div className="mb-6">
              <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">من أنت؟</h1>
              <p className="mt-1 text-jmn-outline text-sm">اختر نوع حسابك للمتابعة</p>
            </div>
            <div className="space-y-3">
              {roles.map(r => (
                <button
                  key={r.value}
                  onClick={() => { setSelectedRole(r.value); setStep(2) }}
                  className={`w-full text-start border-2 rounded-lg p-4 transition-all duration-150 hover:shadow-card ${
                    selectedRole === r.value ? `${r.color} bg-jmn-surface-low` : 'border-jmn-outline-variant bg-jmn-surface-lowest'
                  }`}
                >
                  <p className="font-semibold text-jmn-on-surface text-sm">{r.label}</p>
                  <p className="text-xs text-jmn-outline mt-0.5">{r.desc}</p>
                </button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-4">
              <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">أنشئ حسابك</h1>
              <p className="mt-1 text-jmn-outline text-sm">أدخل بياناتك للتسجيل</p>
            </div>
            <Input label="الاسم الكامل" placeholder="محمد أحمد" value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              icon={<User className="w-4 h-4" />} required />
            <Input label="رقم الجوال" type="tel" placeholder="05xxxxxxxx" value={form.phone}
              onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              icon={<Phone className="w-4 h-4" />} required />
            <div className="relative">
              <Input label="كلمة المرور" type={showPassword ? 'text' : 'password'} placeholder="8 أحرف على الأقل"
                value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                icon={<Lock className="w-4 h-4" />} required />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute end-3 bottom-3 text-jmn-outline">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-jmn-outline">
              بالتسجيل، أنت توافق على{' '}
              <Link href="/terms" className="text-jmn-secondary underline">شروط الاستخدام</Link>
              {' '}و{' '}
              <Link href="/privacy" className="text-jmn-secondary underline">سياسة الخصوصية</Link>
            </p>
            <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="rounded-lg">
              إنشاء الحساب
            </Button>
          </form>
        )}

        <p className="text-center text-sm text-jmn-outline mt-6">
          لديك حساب؟{' '}
          <Link href="/login" className="text-jmn-secondary font-semibold hover:underline">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  )
}
