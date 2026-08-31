import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { LoadingState } from '../../components/ui/LoadingState'
import { formatKES } from '../../lib/format'
import { useApp } from '../../context/AppContext'
import { api } from '../../services/api'

interface ReviewState {
  anchorId: string
  amount: number
  tenor: number
  purpose: string
}

export default function LoanReview() {
  const navigate = useNavigate()
  const location = useLocation()
  const { anchors, refresh } = useApp()
  const state = location.state as ReviewState | undefined
  const [submitting, setSubmitting] = useState(false)

  if (!state) {
    navigate('/loan/apply', { replace: true })
    return null
  }

  const anchor = anchors.find((a) => a.id === state.anchorId)

  // Prototype-only placeholder pricing, shown clearly labelled — real rates
  // come from the NCBA BOOSTA pricing engine, not the frontend.
  const processingFee = Math.round(state.amount * 0.035)
  const interest = Math.round(state.amount * 0.0038 * (state.tenor / 7))
  const insurance = Math.round(state.amount * 0.00011)
  const exciseDuty = Math.round(processingFee * 0.02)
  const disbursed = state.amount - processingFee - interest - insurance - exciseDuty
  const dueDate = new Date(Date.now() + state.tenor * 86400000)

  async function confirm() {
    setSubmitting(true)
    const application = await api.submitApplication({
      anchorId: state!.anchorId,
      amount: state!.amount,
      tenorDays: state!.tenor,
      purpose: state!.purpose,
    })
    await refresh()
    navigate(`/loan/status/${application.id}`, { replace: true })
  }

  if (submitting) {
    return (
      <AppShell title="Submitting" nav={false}>
        <LoadingState label="Submitting your application…" />
      </AppShell>
    )
  }

  return (
    <AppShell title="Review application" back>
      <div className="max-w-md">
        <p className="text-xs font-semibold text-amber-600 bg-amber-50 rounded-lg px-3 py-2 mb-4">
          Prototype data — rates shown are placeholders, not final NCBA pricing.
        </p>

        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-slate-500">Requested amount</p>
              <p className="text-2xl font-bold text-boosta-navy">{formatKES(state.amount)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Supplier</p>
              <p className="font-semibold text-boosta-navy">{anchor?.name}</p>
            </div>
          </div>

          <div className="space-y-2 text-sm border-t border-slate-100 pt-3">
            <Row label="Processing fee" value={formatKES(processingFee)} />
            <Row label="Interest" value={formatKES(interest)} />
            <Row label="Insurance (credit life)" value={formatKES(insurance)} />
            <Row label="Excise duty" value={formatKES(exciseDuty)} />
            <Row label="Tenor" value={`${state.tenor} days`} />
            <Row label="Due date" value={dueDate.toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })} />
            <Row label="Purpose" value={state.purpose} />
          </div>

          <div className="border-t border-slate-100 mt-3 pt-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-boosta-navy">Amount to be disbursed</p>
            <p className="text-lg font-bold text-boosta-navy">{formatKES(disbursed)}</p>
          </div>
          <p className="text-xs text-slate-500 mt-1">Paid directly to {anchor?.name}'s NCBA account.</p>
        </Card>

        <Button full onClick={confirm}>Confirm and submit</Button>
      </div>
    </AppShell>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-boosta-navy">{value}</span>
    </div>
  )
}
