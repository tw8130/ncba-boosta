import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle2, Clock, XCircle, FileSearch, ChevronRight, Info } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { EmptyState } from '../../components/ui/EmptyState'
import { LoadingState } from '../../components/ui/LoadingState'
import { ProgressIndicator, type TimelineStep } from '../../components/ui/ProgressIndicator'
import { formatDateTime, formatKES } from '../../lib/format'
import { applicationStatusMeta, declineReasonCopy } from '../../lib/status'
import { useApp } from '../../context/AppContext'

export default function LoanStatus() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applications, anchors, loading, refresh } = useApp()

  // The mock backend approves an under-assessment application asynchronously
  // (simulating a real credit engine). Poll once, shortly after, so the
  // dashboard, anchors and this screen pick up the update without a manual
  // page reload — this is what a websocket/polling layer would do for real.
  const current = applications.find((a) => a.id === id)
  useEffect(() => {
    if (current?.status === 'UNDER_ASSESSMENT') {
      const t = setTimeout(() => refresh(), 2600)
      return () => clearTimeout(t)
    }
  }, [current?.status, refresh])

  if (loading) {
    return (
      <AppShell title="Applications">
        <LoadingState />
      </AppShell>
    )
  }

  if (!id) {
    return (
      <AppShell title="Application status">
        {applications.length === 0 ? (
          <EmptyState icon={FileSearch} title="No applications yet" detail="Applications you submit will appear here so you can track their progress." />
        ) : (
          <div className="space-y-3 max-w-xl">
            {applications.map((app) => {
              const meta = applicationStatusMeta[app.status]
              const anchor = anchors.find((a) => a.id === app.anchorId)
              return (
                <button key={app.id} onClick={() => navigate(`/loan/status/${app.id}`)} className="w-full text-left">
                  <Card className="p-4 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-boosta-navy">{app.reference}</p>
                        <StatusBadge label={meta.label} tone={meta.tone} />
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {anchor?.name} · {formatKES(app.requestedAmount)} · {formatDateTime(app.submittedAt)}
                      </p>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 shrink-0" />
                  </Card>
                </button>
              )
            })}
          </div>
        )}
      </AppShell>
    )
  }

  const app = current
  if (!app) {
    return (
      <AppShell title="Application status" back>
        <EmptyState icon={XCircle} title="Application not found" detail="We couldn't find that application. It may have been an older reference." />
      </AppShell>
    )
  }

  const anchor = anchors.find((a) => a.id === app.anchorId)
  const meta = applicationStatusMeta[app.status]

  const steps: TimelineStep[] = [
    { label: 'Application submitted', detail: formatDateTime(app.submittedAt), state: 'done' },
    {
      label: app.status === 'DECLINED' ? 'Application declined' : 'Credit assessment',
      detail: app.decisionAt ? formatDateTime(app.decisionAt) : 'In progress',
      state: app.status === 'UNDER_ASSESSMENT' ? 'current' : 'done',
    },
    {
      label: app.status === 'DECLINED' ? 'No disbursement made' : 'Funds disbursed',
      detail: app.status === 'DISBURSED' ? formatKES(app.disbursedAmount) : undefined,
      state: app.status === 'DISBURSED' ? 'done' : app.status === 'DECLINED' ? 'done' : 'upcoming',
    },
  ]

  return (
    <AppShell title={app.reference} back>
      <div className="max-w-md">
        <Card className="p-5 mb-4 text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-3">
            {app.status === 'DISBURSED' || app.status === 'APPROVED' ? (
              <CheckCircle2 className="text-emerald-500" size={30} />
            ) : app.status === 'DECLINED' ? (
              <XCircle className="text-red-500" size={30} />
            ) : (
              <Clock className="text-amber-500" size={30} />
            )}
          </div>
          <StatusBadge label={meta.label} tone={meta.tone} />
          <p className="text-2xl font-bold text-boosta-navy mt-2">{formatKES(app.requestedAmount)}</p>
          <p className="text-xs text-slate-500">{anchor?.name} · {app.reference}</p>
        </Card>

        {app.status === 'DECLINED' && app.declineReason && (
          <Card className="p-4 mb-4 border-amber-200 bg-amber-50">
            <div className="flex gap-2">
              <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Your application could not be completed</p>
                <p className="text-sm text-amber-700 mt-1">{declineReasonCopy[app.declineReason]}</p>
                <p className="text-xs text-amber-700 mt-2 font-medium">
                  This does not affect your approved Boosta limit — your limit status is shown separately on your dashboard and My Anchors page.
                </p>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-4">
          <p className="text-sm font-semibold text-boosta-navy mb-3">Timeline</p>
          <ProgressIndicator steps={steps} />
        </Card>

        <div className="mt-4 flex gap-3">
          {app.status === 'DECLINED' ? (
            <Button full onClick={() => navigate(`/loan/apply?anchor=${app.anchorId}`)}>Try again</Button>
          ) : (
            <Button full variant="secondary" onClick={() => navigate(`/loan/details/${app.id}`)}>View full breakdown</Button>
          )}
        </div>
      </div>
    </AppShell>
  )
}
