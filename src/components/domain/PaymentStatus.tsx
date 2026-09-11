import { CheckCircle2, XCircle, Clock, Loader2, AlertTriangle, WifiOff } from 'lucide-react'
import type { StkStage } from '../../types'

const stageMeta: Record<StkStage, { icon: typeof CheckCircle2; color: string; animate?: boolean }> = {
  IDLE: { icon: Clock, color: 'text-slate-400' },
  SENDING: { icon: Loader2, color: 'text-boosta-blue', animate: true },
  SENT: { icon: Loader2, color: 'text-boosta-blue', animate: true },
  WAITING_CONFIRMATION: { icon: Loader2, color: 'text-boosta-blue', animate: true },
  WRONG_PIN: { icon: XCircle, color: 'text-red-500' },
  CANCELLED: { icon: XCircle, color: 'text-red-500' },
  TIMEOUT: { icon: WifiOff, color: 'text-amber-500' },
  INSUFFICIENT_FUNDS: { icon: AlertTriangle, color: 'text-amber-500' },
  SYSTEM_FAILURE: { icon: AlertTriangle, color: 'text-red-500' },
  SUCCESS: { icon: CheckCircle2, color: 'text-emerald-500' },
}

export function PaymentStatusIcon({ stage, size = 48 }: { stage: StkStage; size?: number }) {
  const meta = stageMeta[stage]
  const Icon = meta.icon
  return (
    <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center bg-slate-50 ${meta.color}`}>
      <Icon size={size} className={meta.animate ? 'animate-spin' : ''} />
    </div>
  )
}
