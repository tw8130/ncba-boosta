import { useParams } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { EmptyState } from '../../components/ui/EmptyState'
import { formatDate, formatDateTime, formatKES } from '../../lib/format'
import { applicationStatusMeta } from '../../lib/status'
import { useApp } from '../../context/AppContext'
import { FileX2 } from 'lucide-react'

export default function LoanDetails() {
  const { id } = useParams()
  const { applications, anchors } = useApp()
  const app = applications.find((a) => a.id === id)

  if (!app) {
    return (
      <AppShell title="Application details" back>
        <EmptyState icon={FileX2} title="Application not found" detail="This application reference could not be located." />
      </AppShell>
    )
  }

  const anchor = anchors.find((a) => a.id === app.anchorId)
  const meta = applicationStatusMeta[app.status]

  return (
    <AppShell title={app.reference} back>
      <div className="max-w-md space-y-4">
        <Card className="p-4">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs text-slate-500">Reference</p>
            <StatusBadge label={meta.label} tone={meta.tone} />
          </div>
          <p className="font-bold text-boosta-navy">{app.reference}</p>
        </Card>

        <Card className="p-4">
          <p className="text-sm font-semibold text-boosta-navy mb-3">Loan details</p>
          <div className="space-y-2 text-sm">
            <Row label="Anchor / supplier" value={anchor?.name ?? '—'} />
            <Row label="Requested amount" value={formatKES(app.requestedAmount)} />
            <Row label="Purpose" value={app.purpose} />
            <Row label="Tenor" value={`${app.tenorDays} days`} />
            {app.dueDate && <Row label="Due date" value={formatDate(app.dueDate)} />}
          </div>
        </Card>

        {app.status !== 'DECLINED' && (
          <Card className="p-4">
            <p className="text-sm font-semibold text-boosta-navy mb-3">Cost summary</p>
            <div className="space-y-2 text-sm">
              <Row label="Processing fee" value={formatKES(app.processingFee)} />
              <Row label="Interest" value={formatKES(app.interest)} />
              <Row label="Insurance" value={formatKES(app.insurance)} />
              <Row label="Excise duty" value={formatKES(app.exciseDuty)} />
            </div>
            <div className="border-t border-slate-100 mt-3 pt-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-boosta-navy">Disbursed to {anchor?.name}</p>
              <p className="font-bold text-boosta-navy">{formatKES(app.disbursedAmount)}</p>
            </div>
          </Card>
        )}

        <Card className="p-4">
          <div className="space-y-2 text-sm">
            <Row label="Submitted" value={formatDateTime(app.submittedAt)} />
            {app.decisionAt && <Row label="Decision" value={formatDateTime(app.decisionAt)} />}
          </div>
        </Card>
      </div>
    </AppShell>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-boosta-navy text-right">{value}</span>
    </div>
  )
}
