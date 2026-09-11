import { ArrowDownLeft, ArrowUpRight, Receipt, ShieldAlert } from 'lucide-react'
import { StatusBadge } from '../ui/StatusBadge'
import { formatDate, formatKES } from '../../lib/format'
import { transactionStatusMeta } from '../../lib/status'
import type { Transaction, Anchor } from '../../types'

const typeMeta = {
  DISBURSEMENT: { label: 'Disbursement', icon: ArrowUpRight, color: 'text-blue-600 bg-blue-50' },
  REPAYMENT: { label: 'Repayment', icon: ArrowDownLeft, color: 'text-emerald-600 bg-emerald-50' },
  PARTIAL_REPAYMENT: { label: 'Partial repayment', icon: ArrowDownLeft, color: 'text-emerald-600 bg-emerald-50' },
  FEE: { label: 'Fee', icon: Receipt, color: 'text-slate-600 bg-slate-100' },
  PENALTY: { label: 'Penalty', icon: ShieldAlert, color: 'text-red-600 bg-red-50' },
} as const

export function TransactionRow({ txn, anchor }: { txn: Transaction; anchor?: Anchor }) {
  const meta = typeMeta[txn.type]
  const Icon = meta.icon
  const statusMeta = transactionStatusMeta[txn.status]
  return (
    <div className="flex items-center gap-3 py-3 border-b border-slate-100 last:border-0">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${meta.color}`}>
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-boosta-navy">{meta.label}</p>
        <p className="text-xs text-slate-500">{anchor?.name ?? 'NCBA BOOSTA'} · {formatDate(txn.date)} · {txn.reference}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-semibold text-boosta-navy">{formatKES(txn.amount)}</p>
        <StatusBadge label={statusMeta.label} tone={statusMeta.tone} />
      </div>
    </div>
  )
}
