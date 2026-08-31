import { ChevronRight, AlertCircle } from 'lucide-react'
import { Card } from '../ui/Card'
import { StatusBadge } from '../ui/StatusBadge'
import { formatKES } from '../../lib/format'
import { limitStatusMeta } from '../../lib/status'
import type { Anchor } from '../../types'

export function AnchorCard({ anchor, onClick, selectable = false, selected = false }: {
  anchor: Anchor
  onClick?: () => void
  selectable?: boolean
  selected?: boolean
}) {
  const meta = limitStatusMeta[anchor.limitStatus]
  const usagePct = anchor.approvedLimit > 0 ? Math.round((anchor.usedLimit / anchor.approvedLimit) * 100) : 0

  return (
    <Card
      className={`p-4 ${onClick ? 'cursor-pointer hover:border-boosta-blue' : ''} ${selected ? 'ring-2 ring-boosta-blue border-boosta-blue' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-boosta-sky text-boosta-blue font-bold flex items-center justify-center shrink-0">
          {anchor.logoInitial}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-boosta-navy truncate">{anchor.name}</p>
            {anchor.type === 'SUB_ANCHOR' && <span className="text-[10px] text-slate-400 uppercase tracking-wide">Sub-anchor</span>}
          </div>
          <p className="text-xs text-slate-500">
            {anchor.activeLoanId ? `Active loan: ${formatKES(anchor.usedLimit)}` : 'No active loan'}
          </p>
        </div>
        {selectable ? (
          <div className={`w-5 h-5 rounded-full border-2 shrink-0 ${selected ? 'border-boosta-blue bg-boosta-blue' : 'border-slate-300'}`} />
        ) : (
          onClick && <ChevronRight size={18} className="text-slate-400 shrink-0" />
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[11px] text-slate-500">Available</p>
          <p className="font-bold text-boosta-navy">{formatKES(anchor.availableLimit)}</p>
        </div>
        <StatusBadge label={meta.label} tone={meta.tone as any} />
      </div>

      {anchor.limitStatus === 'SUSPENDED_CRB' && (
        <div className="mt-2 flex items-start gap-1.5 text-amber-700 text-xs bg-amber-50 rounded-lg px-2.5 py-2">
          <AlertCircle size={13} className="mt-0.5 shrink-0" />
          <span>This limit is on hold pending a routine check. Your approved amount is unaffected.</span>
        </div>
      )}

      <div className="mt-3">
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div className="h-full bg-boosta-blue rounded-full" style={{ width: `${usagePct}%` }} />
        </div>
        <p className="text-[11px] text-slate-400 mt-1">{usagePct}% of {formatKES(anchor.approvedLimit)} used</p>
      </div>
    </Card>
  )
}
