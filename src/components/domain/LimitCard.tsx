import { Card } from '../ui/Card'
import { StatusBadge } from '../ui/StatusBadge'
import { formatKES } from '../../lib/format'
import type { Anchor } from '../../types'

export function LimitCard({ totalApproved, totalUsed, totalAvailable, anchors }: {
  totalApproved: number
  totalUsed: number
  totalAvailable: number
  anchors: Anchor[]
}) {
  const onHold = anchors.some((a) => a.limitStatus === 'SUSPENDED_CRB')
  return (
    <Card className="p-5 bg-gradient-to-br from-boosta-navy to-blue-900 text-white border-none">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-blue-100 font-medium">My Boosta limit</p>
        {onHold && <StatusBadge label="Part on hold" tone="warning" />}
      </div>
      <p className="text-xs text-blue-200 mb-0.5">Available to use, right now</p>
      <p className="text-4xl font-extrabold mb-4">{formatKES(totalAvailable)}</p>
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
        <div>
          <p className="text-xs text-blue-200">Approved limit</p>
          <p className="font-semibold">{formatKES(totalApproved)}</p>
        </div>
        <div>
          <p className="text-xs text-blue-200">Used</p>
          <p className="font-semibold">{formatKES(totalUsed)}</p>
        </div>
      </div>
    </Card>
  )
}
