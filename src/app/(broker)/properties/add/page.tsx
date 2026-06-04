'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Upload, MapPin, Home, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

const STEPS = ['النوع والغرض', 'التفاصيل', 'الموقع', 'الصور', 'مراجعة']

const propertyTypes = [
  { value: 'apartment', label: 'شقة', icon: '🏢' },
  { value: 'villa', label: 'فيلا', icon: '🏡' },
  { value: 'office', label: 'مكتب تجاري', icon: '🏢' },
  { value: 'land', label: 'أرض', icon: '🌿' },
  { value: 'warehouse', label: 'مستودع', icon: '🏭' },
  { value: 'shop', label: 'محل تجاري', icon: '🏪' },
]

export default function AddPropertyPage() {
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({
    type: '', purpose: 'sale', title: '', price: '', area: '',
    bedrooms: '', bathrooms: '', floor: '', city: '', district: '', address: '',
    description: '',
  })

  const next = () => setStep(s => Math.min(s + 1, STEPS.length - 1))
  const prev = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2000))
    setLoading(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="min-h-screen bg-jmn-background flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="font-serif text-2xl font-semibold text-jmn-on-surface">تم رفع العقار!</h2>
        <p className="mt-2 text-jmn-outline text-sm max-w-xs">تم إرسال عقارك للمراجعة وسيظهر بعد الموافقة</p>
        <Button variant="primary" className="mt-8 rounded-xl" onClick={() => window.location.href = '/broker/dashboard'}>
          العودة للوحة التحكم
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col">
      {/* Header */}
      <div className="bg-jmn-primary px-4 pt-12 pb-4">
        <h1 className="font-serif text-lg font-semibold text-white">إضافة عقار جديد</h1>
        <p className="text-white/60 text-sm mt-0.5">الخطوة {step + 1} من {STEPS.length}: {STEPS[step]}</p>
        {/* Progress */}
        <div className="flex gap-1 mt-3">
          {STEPS.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full transition-all ${i <= step ? 'bg-jmn-secondary' : 'bg-white/20'}`} />
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 py-5">
        {/* Step 0: Type & Purpose */}
        {step === 0 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <p className="text-sm font-semibold text-jmn-on-surface-variant mb-3 uppercase tracking-wider">الغرض</p>
              <div className="grid grid-cols-2 gap-3">
                {[{ value: 'sale', label: 'للبيع' }, { value: 'rent', label: 'للإيجار' }].map(p => (
                  <button key={p.value} onClick={() => setForm(f => ({ ...f, purpose: p.value }))}
                    className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${
                      form.purpose === p.value ? 'border-jmn-secondary bg-jmn-secondary text-white' :
                      'border-jmn-outline-variant bg-jmn-surface-lowest text-jmn-on-surface'
                    }`}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-jmn-on-surface-variant mb-3 uppercase tracking-wider">نوع العقار</p>
              <div className="grid grid-cols-3 gap-2">
                {propertyTypes.map(t => (
                  <button key={t.value} onClick={() => setForm(f => ({ ...f, type: t.value }))}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                      form.type === t.value ? 'border-jmn-secondary bg-jmn-secondary/10' :
                      'border-jmn-outline-variant bg-jmn-surface-lowest hover:border-jmn-secondary/40'
                    }`}>
                    <span className="text-2xl">{t.icon}</span>
                    <span className="text-xs font-medium text-jmn-on-surface">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Details */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <Input label="عنوان العقار" placeholder="مثال: فيلا فاخرة في حي النرجس"
              value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="السعر (ريال)" type="number" placeholder="0"
                value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
              <Input label="المساحة (م²)" type="number" placeholder="0"
                value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))} />
            </div>
            {(form.type === 'apartment' || form.type === 'villa') && (
              <div className="grid grid-cols-3 gap-3">
                <Input label="غرف النوم" type="number" placeholder="0"
                  value={form.bedrooms} onChange={e => setForm(f => ({ ...f, bedrooms: e.target.value }))} />
                <Input label="الحمامات" type="number" placeholder="0"
                  value={form.bathrooms} onChange={e => setForm(f => ({ ...f, bathrooms: e.target.value }))} />
                <Input label="الدور" placeholder="أرضي"
                  value={form.floor} onChange={e => setForm(f => ({ ...f, floor: e.target.value }))} />
              </div>
            )}
            <div>
              <label className="input-label">وصف العقار</label>
              <textarea rows={4} placeholder="اكتب وصفاً تفصيلياً للعقار..."
                value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                className="w-full border border-jmn-outline-variant rounded bg-jmn-surface-lowest px-4 py-3 text-jmn-on-surface text-sm resize-none focus:outline-none focus:border-jmn-secondary focus:ring-1 focus:ring-jmn-secondary" />
            </div>
          </div>
        )}

        {/* Step 2: Location */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <Input label="المدينة" placeholder="الرياض"
              value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
              icon={<MapPin className="w-4 h-4" />} />
            <Input label="الحي" placeholder="حي النرجس"
              value={form.district} onChange={e => setForm(f => ({ ...f, district: e.target.value }))} />
            <Input label="العنوان التفصيلي" placeholder="شارع التخصصي"
              value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
            {/* Map placeholder */}
            <div className="aspect-video bg-jmn-surface-container rounded-xl flex items-center justify-center border-2 border-dashed border-jmn-outline-variant">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-jmn-outline mx-auto mb-2" />
                <p className="text-sm text-jmn-outline">اضغط لتحديد الموقع على الخريطة</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Images */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="border-2 border-dashed border-jmn-outline-variant rounded-xl p-8 text-center hover:border-jmn-secondary transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-jmn-outline mx-auto mb-3" />
              <p className="font-medium text-jmn-on-surface text-sm">اضغط لرفع الصور</p>
              <p className="text-xs text-jmn-outline mt-1">PNG, JPG حتى 10MB لكل صورة</p>
            </div>
            <p className="text-xs text-jmn-outline text-center">يفضل رفع 5 صور على الأقل لجذب المزيد من العملاء</p>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="space-y-4 animate-fade-in">
            <h3 className="font-serif font-semibold text-jmn-on-surface">مراجعة التفاصيل</h3>
            <div className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card space-y-3 text-sm">
              {[
                { label: 'الغرض', value: form.purpose === 'sale' ? 'للبيع' : 'للإيجار' },
                { label: 'النوع', value: propertyTypes.find(t => t.value === form.type)?.label ?? '-' },
                { label: 'العنوان', value: form.title || '-' },
                { label: 'السعر', value: form.price ? `${form.price} ريال` : '-' },
                { label: 'المساحة', value: form.area ? `${form.area} م²` : '-' },
                { label: 'الموقع', value: form.district && form.city ? `${form.district}، ${form.city}` : '-' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-jmn-outline">{label}</span>
                  <span className="font-medium text-jmn-on-surface">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="px-4 py-4 bg-jmn-surface-lowest border-t border-jmn-outline-variant flex gap-3">
        {step > 0 && (
          <Button variant="ghost" size="md" onClick={prev} className="flex items-center gap-1 border border-jmn-outline-variant">
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            السابق
          </Button>
        )}
        <Button
          variant="primary"
          size="md"
          fullWidth
          loading={loading}
          onClick={step === STEPS.length - 1 ? handleSubmit : next}
          className="flex items-center justify-center gap-1 rounded-lg"
        >
          {step === STEPS.length - 1 ? 'نشر العقار' : 'التالي'}
          {step < STEPS.length - 1 && <ChevronLeft className="w-4 h-4 rtl:rotate-180" />}
        </Button>
      </div>
    </div>
  )
}
