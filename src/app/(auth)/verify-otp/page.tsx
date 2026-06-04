'use client'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Logo from '@/components/shared/Logo'
import Button from '@/components/ui/Button'
import { ShieldCheck } from 'lucide-react'

export default function VerifyOTPPage() {
  const router = useRouter()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [resendCountdown, setResendCountdown] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (i: number, val: string) => {
    if (!/^\d*$/.test(val)) return
    const next = [...otp]
    next[i] = val.slice(-1)
    setOtp(next)
    if (val && i < 5) inputRefs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) inputRefs.current[i - 1]?.focus()
  }

  const handleVerify = async () => {
    if (otp.some(d => !d)) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    router.push('/home')
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col px-6 py-10">
      <div className="flex justify-center mb-10">
        <Logo size="md" />
      </div>

      <div className="flex flex-col items-center text-center flex-1">
        <div className="w-16 h-16 rounded-full bg-jmn-secondary-container flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-jmn-secondary" />
        </div>
        <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">التحقق من الهوية</h1>
        <p className="mt-2 text-jmn-outline text-sm max-w-xs">
          أدخل الرمز المكون من 6 أرقام المرسل إلى رقم جوالك
        </p>
        <p className="mt-1 font-semibold text-jmn-primary-container text-sm" dir="ltr">+966 5x xxx xxxx</p>

        {/* OTP inputs */}
        <div className="flex gap-3 mt-8" dir="ltr">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { inputRefs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className={`w-11 h-14 text-center text-xl font-bold border-2 rounded-lg font-sans
                focus:outline-none transition-all duration-150
                ${digit ? 'border-jmn-secondary bg-jmn-secondary-container text-jmn-secondary'
                       : 'border-jmn-outline-variant bg-jmn-surface-lowest text-jmn-on-surface'}
                focus:border-jmn-secondary`}
            />
          ))}
        </div>

        {/* Resend */}
        <p className="mt-6 text-sm text-jmn-outline">
          لم يصلك الرمز؟{' '}
          {resendCountdown > 0 ? (
            <span className="text-jmn-primary-container">{resendCountdown} ثانية</span>
          ) : (
            <button className="text-jmn-secondary font-semibold hover:underline" onClick={() => setResendCountdown(60)}>
              إعادة الإرسال
            </button>
          )}
        </p>

        <Button
          onClick={handleVerify}
          variant="primary"
          fullWidth
          size="lg"
          loading={loading}
          disabled={otp.some(d => !d)}
          className="mt-8 rounded-lg max-w-sm"
        >
          تحقق وتابع
        </Button>
      </div>
    </div>
  )
}
