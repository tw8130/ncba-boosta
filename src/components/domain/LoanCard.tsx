import { Card } from '../ui/Card'
import { StatusBadge } from '../ui/StatusBadge'
import { formatDate, formatKES } from '../../lib/format'
import { loanStatusMeta } from '../../lib/status'
import type { Loan, Anchor } from '../../types'

export function LoanCard({ loan, anchor }: { loan: Loan; anchor?: Anchor }) {
  const meta = loanStatusMeta[loan.status]
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs text-slate-500">Active loan · {anchor?.name ?? 'Anchor'}</p>
          <p className="text-2xl font-bold text-boosta-navy">{formatKES(loan.outstandingBalance)}</p>
          <p className="text-xs text-slate-400">of {formatKES(loan.principal)} borrowed</p>
        </div>
        <StatusBadge label={meta.label} tone={meta.tone} />
      </div>
      <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
        <span>Disbursed {formatDate(loan.disbursedAt)}</span>
        <span className="font-medium text-boosta-navy">Due {formatDate(loan.dueDate)}</span>
      </div>
    </Card>
  )
}
