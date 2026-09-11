import {
  CheckCircle2, Banknote, AlertTriangle, Clock, FileCheck, Settings, XCircle,
} from 'lucide-react'
import { formatDateTime } from '../../lib/format'
import type { AppNotification, NotificationType } from '../../types'

const typeMeta: Record<NotificationType, { icon: typeof CheckCircle2; color: string }> = {
  LOAN_APPROVED: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  LOAN_DISBURSED: { icon: Banknote, color: 'text-blue-600 bg-blue-50' },
  REPAYMENT_SUCCESS: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  PARTIAL_REPAYMENT: { icon: Banknote, color: 'text-blue-600 bg-blue-50' },
  DUE_SOON: { icon: Clock, color: 'text-amber-600 bg-amber-50' },
  PAYMENT_FAILED: { icon: XCircle, color: 'text-red-600 bg-red-50' },
  LIMIT_REVIEW_SUBMITTED: { icon: FileCheck, color: 'text-blue-600 bg-blue-50' },
  LIMIT_REVIEW_APPROVED: { icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
  LIMIT_CHANGED: { icon: FileCheck, color: 'text-blue-600 bg-blue-50' },
  APPLICATION_DECLINED: { icon: AlertTriangle, color: 'text-amber-600 bg-amber-50' },
  SYSTEM_MAINTENANCE: { icon: Settings, color: 'text-slate-600 bg-slate-100' },
}

export function NotificationItem({ notification, onClick }: { notification: AppNotification; onClick?: () => void }) {
  const meta = typeMeta[notification.type]
  const Icon = meta.icon
  return (
    <button onClick={onClick} className="w-full flex gap-3 py-3 text-left border-b border-slate-100 last:border-0">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${meta.color}`}>
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-boosta-navy">{notification.title}</p>
          {!notification.read && <span className="w-2 h-2 rounded-full bg-boosta-blue shrink-0" />}
        </div>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notification.body}</p>
        <p className="text-[11px] text-slate-400 mt-1">{formatDateTime(notification.date)}</p>
      </div>
    </button>
  )
}
