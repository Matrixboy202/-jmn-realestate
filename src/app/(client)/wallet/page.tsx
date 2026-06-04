'use client'
import { useState } from 'react'
import { Plus, ArrowDown, ArrowUp, CreditCard, Clock, CheckCircle, XCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { formatPrice, formatDate } from '@/lib/utils'

const transactions = [
  { id: '1', type: 'credit', label: 'إيداع من بطاقة مدى', amount: 5000, date: '2026-06-01', status: 'completed' },
  { id: '2', type: 'debit', label: 'دفع إيجار شهر يونيو', amount: 8500, date: '2026-06-01', status: 'completed' },
  { id: '3', type: 'credit', label: 'استرداد مبلغ حجز', amount: 500, date: '2026-05-28', status: 'completed' },
  { id: '4', type: 'debit', label: 'رسوم خدمة', amount: 150, date: '2026-05-25', status: 'pending' },
  { id: '5', type: 'debit', label: 'دفعة عربون عقار', amount: 25000, date: '2026-05-20', status: 'completed' },
]

const paymentMethods = [
  { type: 'mada', last4: '4521', name: 'بطاقة مدى' },
  { type: 'visa', last4: '8834', name: 'Visa' },
]

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'credit' | 'debit'>('all')
  const balance = 12350
  const filtered = transactions.filter(t => activeTab === 'all' ? true : t.type === activeTab)

  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Wallet card */}
      <div className="bg-gradient-to-br from-jmn-primary-container to-jmn-primary px-4 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute top-4 end-4 w-32 h-32 rounded-full bg-jmn-secondary/10 -translate-y-1/2 translate-x-1/2" />
        <p className="text-white/60 text-sm mb-1">رصيدك الحالي</p>
        <p className="font-serif text-4xl font-bold text-white">{formatPrice(balance)}</p>

        <div className="grid grid-cols-2 gap-3 mt-6">
          <Button variant="ghost" size="sm"
            className="bg-white/15 text-white hover:bg-white/25 border border-white/20 flex items-center gap-2 justify-center rounded-xl">
            <Plus className="w-4 h-4" />
            إيداع
          </Button>
          <Button variant="ghost" size="sm"
            className="bg-white/15 text-white hover:bg-white/25 border border-white/20 flex items-center gap-2 justify-center rounded-xl">
            <ArrowUp className="w-4 h-4" />
            سحب
          </Button>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">
        {/* Payment methods */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">طرق الدفع</h3>
            <button className="text-jmn-secondary text-xs font-medium flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" />
              إضافة
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {paymentMethods.map(m => (
              <div key={m.last4} className="flex-shrink-0 bg-jmn-surface-lowest rounded-xl p-4 shadow-card flex items-center gap-3 min-w-[160px]">
                <div className="w-10 h-10 rounded-lg bg-jmn-primary-container flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-jmn-on-primary-container" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-jmn-on-surface">{m.name}</p>
                  <p className="text-xs text-jmn-outline" dir="ltr">•••• {m.last4}</p>
                </div>
              </div>
            ))}
            <button className="flex-shrink-0 border-2 border-dashed border-jmn-outline-variant rounded-xl p-4 flex items-center justify-center gap-2 min-w-[100px] text-jmn-outline hover:border-jmn-secondary hover:text-jmn-secondary transition-colors">
              <Plus className="w-5 h-5" />
              <span className="text-xs font-medium">إضافة</span>
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">سجل المعاملات</h3>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 mb-4">
            {[{ value: 'all', label: 'الكل' }, { value: 'credit', label: 'الواردات' }, { value: 'debit', label: 'المدفوعات' }].map(t => (
              <button key={t.value} onClick={() => setActiveTab(t.value as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  activeTab === t.value ? 'bg-jmn-primary text-white' : 'bg-jmn-surface-container text-jmn-on-surface-variant'
                }`}>
                {t.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filtered.map(tx => (
              <div key={tx.id} className="bg-jmn-surface-lowest rounded-xl p-3 shadow-card flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  tx.type === 'credit' ? 'bg-green-100' : 'bg-red-50'
                }`}>
                  {tx.type === 'credit'
                    ? <ArrowDown className="w-5 h-5 text-green-600" />
                    : <ArrowUp className="w-5 h-5 text-red-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-jmn-on-surface truncate">{tx.label}</p>
                  <p className="text-xs text-jmn-outline">{formatDate(tx.date)}</p>
                </div>
                <div className="text-end">
                  <p className={`font-semibold text-sm ${tx.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>
                    {tx.type === 'credit' ? '+' : '-'}{formatPrice(tx.amount)}
                  </p>
                  <span className={`text-[10px] ${
                    tx.status === 'completed' ? 'text-green-600' :
                    tx.status === 'pending' ? 'text-amber-600' : 'text-red-500'
                  }`}>
                    {tx.status === 'completed' ? '✓ مكتمل' : tx.status === 'pending' ? '⏳ معلق' : '✗ مرفوض'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
