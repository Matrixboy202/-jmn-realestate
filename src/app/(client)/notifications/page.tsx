'use client'
import { useState } from 'react'
import { Bell, Shield, CreditCard, Home, Info, CheckCheck } from 'lucide-react'

const NOTIFICATIONS = [
  { id: '1', type: 'security', title: 'تسجيل دخول جديد', body: 'تم تسجيل دخول جديد من iPhone 15 Pro في الرياض', time: 'منذ 10 دقائق', read: false },
  { id: '2', type: 'payment', title: 'تم استلام الدفعة', body: 'تم استلام دفعة بمبلغ 8,500 ريال لإيجار شهر يونيو', time: 'منذ 2 ساعة', read: false },
  { id: '3', type: 'property', title: 'عقار جديد في حيك المفضل', body: 'تم إضافة فيلا جديدة في حي النرجس تناسب متطلباتك', time: 'منذ 5 ساعات', read: true },
  { id: '4', type: 'info', title: 'تذكير موعد معاينة', body: 'موعدك لمعاينة شقة العليا غداً الساعة 2:00 م', time: 'منذ يوم', read: true },
  { id: '5', type: 'payment', title: 'تذكير دفع الإيجار', body: 'يستحق الدفع بعد 5 أيام - إيجار شهر يوليو', time: 'منذ يومين', read: true },
]

const typeIcon: Record<string, React.ReactNode> = {
  security: <Shield className="w-5 h-5 text-red-500" />,
  payment: <CreditCard className="w-5 h-5 text-green-600" />,
  property: <Home className="w-5 h-5 text-blue-500" />,
  info: <Info className="w-5 h-5 text-jmn-secondary" />,
}

const typeBg: Record<string, string> = {
  security: 'bg-red-50',
  payment: 'bg-green-50',
  property: 'bg-blue-50',
  info: 'bg-amber-50',
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS)
  const unreadCount = notifications.filter(n => !n.read).length

  const markAllRead = () => setNotifications(n => n.map(notif => ({ ...notif, read: true })))

  return (
    <div className="min-h-screen bg-jmn-background">
      {/* Header */}
      <div className="bg-jmn-surface-lowest border-b border-jmn-outline-variant px-4 pt-12 pb-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-xl font-semibold text-jmn-on-surface">التنبيهات</h1>
            {unreadCount > 0 && (
              <span className="bg-jmn-secondary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="flex items-center gap-1 text-jmn-secondary text-xs font-medium">
              <CheckCheck className="w-3.5 h-3.5" />
              قراءة الكل
            </button>
          )}
        </div>
      </div>

      <div className="px-4 py-4 space-y-2">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`bg-jmn-surface-lowest rounded-xl p-4 shadow-card flex gap-3 cursor-pointer transition-all ${
              !n.read ? 'border-s-4 border-jmn-secondary' : ''
            }`}
            onClick={() => setNotifications(prev => prev.map(notif => notif.id === n.id ? { ...notif, read: true } : notif))}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${typeBg[n.type]}`}>
              {typeIcon[n.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-medium leading-snug ${!n.read ? 'text-jmn-on-surface' : 'text-jmn-on-surface-variant'}`}>
                  {n.title}
                </p>
                {!n.read && <span className="w-2 h-2 rounded-full bg-jmn-secondary flex-shrink-0 mt-1" />}
              </div>
              <p className="text-xs text-jmn-outline mt-0.5 leading-relaxed">{n.body}</p>
              <p className="text-[10px] text-jmn-outline mt-1.5">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
