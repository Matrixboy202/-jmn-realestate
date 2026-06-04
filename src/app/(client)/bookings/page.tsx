'use client'
import { useState } from 'react'
import { Calendar, Clock, MapPin, ChevronLeft, ChevronRight, CheckCircle, Phone, MessageCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatDate } from '@/lib/utils'

const TIMES = ['09:00 ص', '10:00 ص', '11:00 ص', '12:00 م', '01:00 م', '02:00 م', '03:00 م', '04:00 م', '05:00 م']

function getDays(offset = 0) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i + offset)
    return d
  })
}

const dayNames = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']

export default function BookingPage() {
  const [weekOffset, setWeekOffset] = useState(0)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState(false)
  const [loading, setLoading] = useState(false)
  const days = getDays(weekOffset * 7)

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-jmn-background flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="font-serif text-2xl font-semibold text-jmn-on-surface">تم حجز الموعد!</h2>
        <p className="mt-2 text-jmn-outline text-sm max-w-xs">
          تم تأكيد موعد المعاينة بنجاح. سيتواصل معك الوسيط للتأكيد.
        </p>
        <div className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card mt-6 w-full max-w-sm text-start space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-jmn-secondary" />
            <span className="text-jmn-on-surface">{selectedDate && formatDate(selectedDate)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-jmn-secondary" />
            <span className="text-jmn-on-surface">{selectedTime}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-jmn-secondary" />
            <span className="text-jmn-on-surface">حي النرجس، الرياض</span>
          </div>
        </div>
        <div className="flex gap-3 mt-6 w-full max-w-sm">
          <a href="tel:+966501234567" className="flex-1">
            <Button variant="secondary" fullWidth size="md" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />اتصال
            </Button>
          </a>
          <a href="https://wa.me/966501234567" target="_blank" className="flex-1">
            <Button variant="primary" fullWidth size="md" className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
              <MessageCircle className="w-4 h-4" />واتساب
            </Button>
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Header */}
      <div className="bg-jmn-primary px-4 pt-12 pb-5">
        <h1 className="font-serif text-xl font-semibold text-white">حجز موعد معاينة</h1>
        <p className="text-white/60 text-sm mt-1">فيلا فاخرة في حي النرجس</p>
      </div>

      <div className="px-4 py-5 space-y-6">
        {/* Date picker */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif font-semibold text-jmn-on-surface">اختر التاريخ</h2>
            <div className="flex gap-1">
              <button onClick={() => setWeekOffset(w => Math.max(0, w - 1))} disabled={weekOffset === 0}
                className="w-7 h-7 rounded-full border border-jmn-outline-variant flex items-center justify-center disabled:opacity-30">
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
              <button onClick={() => setWeekOffset(w => w + 1)}
                className="w-7 h-7 rounded-full border border-jmn-outline-variant flex items-center justify-center">
                <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {days.map(d => {
              const isSelected = selectedDate?.toDateString() === d.toDateString()
              const isToday = new Date().toDateString() === d.toDateString()
              return (
                <button key={d.toISOString()} onClick={() => setSelectedDate(d)}
                  className={`flex-shrink-0 flex flex-col items-center gap-1 py-3 px-3 rounded-xl border-2 min-w-[56px] transition-all ${
                    isSelected ? 'border-jmn-secondary bg-jmn-secondary text-white' :
                    'border-jmn-outline-variant bg-jmn-surface-lowest text-jmn-on-surface hover:border-jmn-secondary/50'
                  }`}>
                  <span className="text-[10px] font-medium">{dayNames[d.getDay()]}</span>
                  <span className={`text-lg font-bold ${isSelected ? 'text-white' : ''}`}>{d.getDate()}</span>
                  {isToday && <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-jmn-secondary'}`} />}
                </button>
              )
            })}
          </div>
        </div>

        {/* Time picker */}
        {selectedDate && (
          <div className="animate-fade-in">
            <h2 className="font-serif font-semibold text-jmn-on-surface mb-3">اختر الوقت</h2>
            <div className="grid grid-cols-3 gap-2">
              {TIMES.map(t => (
                <button key={t} onClick={() => setSelectedTime(t)}
                  className={`py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                    selectedTime === t ? 'border-jmn-secondary bg-jmn-secondary text-white' :
                    'border-jmn-outline-variant bg-jmn-surface-lowest text-jmn-on-surface hover:border-jmn-secondary/50'
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Confirm */}
        {selectedDate && selectedTime && (
          <div className="animate-slide-up">
            <div className="bg-jmn-primary-container/10 rounded-xl p-4 mb-4 space-y-2 border border-jmn-primary-container/20">
              <div className="flex items-center gap-2 text-sm text-jmn-on-surface">
                <Calendar className="w-4 h-4 text-jmn-secondary" />
                <span>{formatDate(selectedDate)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-jmn-on-surface">
                <Clock className="w-4 h-4 text-jmn-secondary" />
                <span>{selectedTime}</span>
              </div>
            </div>
            <Button variant="primary" fullWidth size="lg" loading={loading} onClick={handleConfirm} className="rounded-xl">
              تأكيد الحجز
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
