import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { FileSearch } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { EmptyState } from '../../components/ui/EmptyState'
import { ProgressIndicator, type TimelineStep } from '../../components/ui/ProgressIndicator'
import { formatDateTime } from '../../lib/format'
import { limitReviewStatusMeta } from '../../lib/status'
import { useApp } from '../../context/AppContext'
import type { LimitReview, LimitReviewStatus as Status } from '../../types'

// Demo lifecycle: a submitted review "progresses" so the status screen has
// something to show without needing a real backend behind the prototype.
function projectedStatus(requestedAt: string): Status {
  const ageSeconds = (Date.now() - new Date(requestedAt).getTime()) / 1000
  if (ageSeconds < 4) return 'SUBMITTED'
  if (ageSeconds < 10) return 'UNDER_REVIEW'
  return 'ASSESSMENT_IN_PROGRESS'
}

export default function LimitReviewStatus() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { anchors } = useApp()
  const passed = location.state as LimitReview | undefined

  if (!passed || (id && passed.id !== id)) {
    return (
      <AppShell title="Limit review status" back>
        <EmptyState icon={FileSearch} title="No review found" detail="Start a new limit review from your dashboard." action={<Button onClick={() => navigate('/limit-review')}>Start a review</Button>} />
      </AppShell>
    )
  }

  const status = projectedStatus(passed.requestedAt)
  const meta = limitReviewStatusMeta[status]
  const anchor = anchors.find((a) => a.id === passed.anchorId)

  const order: Status[] = ['SUBMITTED', 'UNDER_REVIEW', 'ASSESSMENT_IN_PROGRESS', 'APPROVED']
  const currentIndex = order.indexOf(status)

  const steps: TimelineStep[] = [
    { label: 'Consent confirmed', detail: formatDateTime(passed.requestedAt), state: 'done' },
    { label: 'Submitted', state: currentIndex >= 0 ? 'done' : 'upcoming' },
    { label: 'Under review', state: currentIndex >= 1 ? (currentIndex === 1 ? 'current' : 'done') : 'upcoming' },
    { label: 'Assessment in progress', state: currentIndex >= 2 ? (currentIndex === 2 ? 'current' : 'done') : 'upcoming' },
    { label: 'Outcome shared', state: currentIndex >= 3 ? 'done' : 'upcoming' },
  ]

  return (
    <AppShell title="Limit review status" back>
      <div className="max-w-md">
        <Card className="p-5 mb-4 text-center">
          <p className="text-xs text-slate-500">Reference</p>
          <p className="font-bold text-boosta-navy mb-2">{passed.reference}</p>
          <StatusBadge label={meta.label} tone={meta.tone} />
          <p className="text-xs text-slate-500 mt-2">{anchor?.name}</p>
        </Card>

        <Card className="p-4">
          <p className="text-sm font-semibold text-boosta-navy mb-3">What's happening</p>
          <ProgressIndicator steps={steps} />
        </Card>

        <p className="text-xs text-slate-400 mt-4 text-center">
          You'll get a notification the moment there's an update — no need to keep checking back.
        </p>

        <Button full variant="secondary" className="mt-4" onClick={() => navigate('/dashboard')}>Back to dashboard</Button>
      </div>
    </AppShell>
  )
}
