import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Landmark, Smartphone, RotateCcw, X } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { LoadingState } from '../../components/ui/LoadingState'
import { EmptyState } from '../../components/ui/EmptyState'
import { PaymentStatusIcon } from '../../components/domain/PaymentStatus'
import { formatKES } from '../../lib/format'
import { useApp } from '../../context/AppContext'
import { api } from '../../services/api'
import { triggerStkPush, stkOutcomeCopy, MAX_STK_ATTEMPTS, type StkOutcome } from '../../services/mpesa'
import type { StkStage } from '../../types'

type Source = 'NCBA' | 'MPESA'

export default function Repay() {
  const navigate = useNavigate()
  const { loans, anchors, loading, refresh } = useApp()
  const activeLoan = loans.find((l) => l.status === 'ACTIVE')
  const anchor = activeLoan ? anchors.find((a) => a.id === activeLoan.anchorId) : undefined

  const [mode, setMode] = useState<'full' | 'partial'>('full')
  const [partialAmount, setPartialAmount] = useState('')
  const [source, setSource] = useState<Source | null>(null)
  const [confirming, setConfirming] = useState(false)

  const [stage, setStage] = useState<StkStage>('IDLE')
  const [attempt, setAttempt] = useState(0)

  if (loading) {
    return (
      <AppShell title="Repay loan">
        <LoadingState />
      </AppShell>
    )
  }

  if (!activeLoan) {
    return (
      <AppShell title="Repay loan">
        <EmptyState icon={Landmark} title="No active loan" detail="You don't have an outstanding Boosta loan to repay right now." />
      </AppShell>
    )
  }

  const amount = mode === 'full' ? activeLoan.outstandingBalance : Number(partialAmount.replace(/,/g, '')) || 0
  const newBalance = Math.max(0, activeLoan.outstandingBalance - amount)

  async function payFromNcba() {
    setConfirming(true)
    await api.repayFromNcbaAccount({ loanId: activeLoan!.id, amount })
    await refresh()
    navigate('/repay/status', { state: { outcome: 'SUCCESS', amount } })
  }

  async function runStkAttempt(nextAttempt: number, forceOutcome?: StkOutcome) {
    setAttempt(nextAttempt)
    setStage('SENDING')
    await new Promise((r) => setTimeout(r, 700))
    setStage('WAITING_CONFIRMATION')
    const outcome = await triggerStkPush(nextAttempt, forceOutcome)
    setStage(outcome)

    if (outcome === 'SUCCESS') {
      await api.applyMpesaRepayment({ loanId: activeLoan!.id, amount })
      await refresh()
      setTimeout(() => navigate('/repay/status', { state: { outcome: 'SUCCESS', amount } }), 1200)
    }
  }

  const retriesLeft = MAX_STK_ATTEMPTS - attempt
  const isTerminalFailure = stage === 'INSUFFICIENT_FUNDS' || stage === 'SYSTEM_FAILURE' || (stage !== 'SUCCESS' && stage !== 'IDLE' && retriesLeft <= 0)
  const isRecoverable = ['WRONG_PIN', 'CANCELLED', 'TIMEOUT'].includes(stage) && retriesLeft > 0

  return (
    <AppShell title="Repay loan" back>
      <div className="max-w-md">
        <Card className="p-4 mb-4">
          <p className="text-xs text-slate-500">Current balance · {anchor?.name}</p>
          <p className="text-3xl font-bold text-boosta-navy">{formatKES(activeLoan.outstandingBalance)}</p>
        </Card>

        {source === 'MPESA' && stage !== 'IDLE' ? (
          <Card className="p-6 text-center">
            <PaymentStatusIcon stage={stage} />
            <p className="font-bold text-boosta-navy mt-4">
              {stage === 'SENDING' && 'Sending request…'}
              {stage === 'WAITING_CONFIRMATION' && 'Check your phone'}
              {stage !== 'SENDING' && stage !== 'WAITING_CONFIRMATION' && stage !== 'SUCCESS' && stkOutcomeCopy(stage as StkOutcome).title}
              {stage === 'SUCCESS' && 'Payment successful'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {stage === 'SENDING' && `An M-Pesa prompt is being sent for ${formatKES(amount)}.`}
              {stage === 'WAITING_CONFIRMATION' && 'Enter your M-Pesa PIN on your phone to confirm.'}
              {stage !== 'SENDING' && stage !== 'WAITING_CONFIRMATION' && stage !== 'SUCCESS' && stkOutcomeCopy(stage as StkOutcome).detail}
              {stage === 'SUCCESS' && `${formatKES(amount)} has been applied to your loan.`}
            </p>

            {isRecoverable && (
              <>
                <p className="text-xs font-semibold text-amber-600 bg-amber-50 rounded-lg px-3 py-2 mt-4 mb-4 inline-block">
                  You have {retriesLeft} attempt{retriesLeft === 1 ? '' : 's'} remaining.
                </p>
                <div className="flex gap-3">
                  <Button variant="secondary" full onClick={() => { setStage('IDLE'); setSource(null); setAttempt(0) }}>
                    <span className="flex items-center justify-center gap-1.5"><X size={15} /> Cancel payment</span>
                  </Button>
                  <Button full onClick={() => runStkAttempt(attempt + 1)}>
                    <span className="flex items-center justify-center gap-1.5"><RotateCcw size={15} /> Try again</span>
                  </Button>
                </div>
              </>
            )}

            {isTerminalFailure && (
              <div className="mt-4">
                <Button full variant="secondary" onClick={() => { setStage('IDLE'); setSource(null); setAttempt(0) }}>
                  Choose a different payment method
                </Button>
              </div>
            )}
          </Card>
        ) : (
          <>
            <Card className="p-4 mb-4">
              <p className="text-sm font-semibold text-boosta-navy mb-3">How much are you paying?</p>
              <div className="flex gap-2 mb-3">
                <button
                  onClick={() => setMode('full')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border ${mode === 'full' ? 'bg-boosta-blue text-white border-boosta-blue' : 'border-slate-200 text-slate-600'}`}
                >
                  Full payment
                </button>
                <button
                  onClick={() => setMode('partial')}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border ${mode === 'partial' ? 'bg-boosta-blue text-white border-boosta-blue' : 'border-slate-200 text-slate-600'}`}
                >
                  Partial payment
                </button>
              </div>
              {mode === 'partial' && (
                <>
                  <input
                    value={partialAmount}
                    onChange={(e) => setPartialAmount(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="Enter amount"
                    inputMode="numeric"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-boosta-blue"
                  />
                  {amount > 0 && (
                    <p className="text-xs text-slate-500 mt-2">
                      New estimated balance: <span className="font-semibold text-boosta-navy">{formatKES(newBalance)}</span>
                    </p>
                  )}
                </>
              )}
            </Card>

            <Card className="p-4">
              <p className="text-sm font-semibold text-boosta-navy mb-3">Payment source</p>
              <div className="space-y-2 mb-4">
                <SourceOption icon={Landmark} label="NCBA account" detail="Instant, no extra steps" active={source === 'NCBA'} onClick={() => setSource('NCBA')} />
                <SourceOption icon={Smartphone} label="M-Pesa" detail="STK push to your phone" active={source === 'MPESA'} onClick={() => setSource('MPESA')} />
              </div>

              <Button
                full
                disabled={amount <= 0 || !source || confirming}
                onClick={() => (source === 'NCBA' ? payFromNcba() : runStkAttempt(1))}
              >
                {confirming ? 'Processing…' : `Pay ${amount > 0 ? formatKES(amount) : ''}`}
              </Button>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  )
}

function SourceOption({ icon: Icon, label, detail, active, onClick }: {
  icon: typeof Landmark
  label: string
  detail: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left ${active ? 'border-boosta-blue bg-boosta-sky' : 'border-slate-200 bg-white'}`}
    >
      <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-boosta-blue shrink-0">
        <Icon size={16} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-boosta-navy">{label}</p>
        <p className="text-xs text-slate-500">{detail}</p>
      </div>
      <div className={`w-[18px] h-[18px] rounded-full border-2 shrink-0 ${active ? 'border-boosta-blue bg-boosta-blue' : 'border-slate-300'}`} />
    </button>
  )
}
