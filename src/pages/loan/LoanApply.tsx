import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { AnchorCard } from '../../components/domain/AnchorCard'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'
import { ErrorAlert } from '../../components/ui/ErrorAlert'
import { formatKES } from '../../lib/format'
import { useApp } from '../../context/AppContext'

const STEPS = ['Anchor', 'Amount', 'Tenor & purpose']
const PURPOSES = ['Stock purchase', 'Restocking ahead of season', 'Bridging a large order']
const TENORS = [7, 14, 30, 60, 90]

export default function LoanApply() {
  const navigate = useNavigate()
  const { anchors } = useApp()
  const [params] = useSearchParams()
  const preselected = params.get('anchor')

  const [step, setStep] = useState(0)
  const [anchorId, setAnchorId] = useState<string | null>(preselected)
  const [amount, setAmount] = useState('')
  const [tenor, setTenor] = useState(30)
  const [purpose, setPurpose] = useState(PURPOSES[0])

  useEffect(() => {
    if (preselected) setStep(1)
  }, [preselected])

  const anchor = anchors.find((a) => a.id === anchorId)
  const amountNum = Number(amount.replace(/,/g, '')) || 0
  const overLimit = anchor ? amountNum > anchor.availableLimit : false
  const onHold = anchor?.limitStatus === 'SUSPENDED_CRB'
  const hasActiveLoan = !!anchor?.activeLoanId

  return (
    <AppShell title="Apply for financing" back>
      <div className="max-w-md">
        <Stepper steps={STEPS} current={step} />

        {step === 0 && (
          <div>
            <h2 className="font-bold text-boosta-navy mb-1">Which anchor is this for?</h2>
            <p className="text-sm text-slate-500 mb-4">Choose the supplier you're financing stock from.</p>
            <div className="space-y-2 mb-6">
              {anchors.map((a) => (
                <AnchorCard key={a.id} anchor={a} selectable selected={anchorId === a.id} onClick={() => setAnchorId(a.id)} />
              ))}
            </div>
            <Button full disabled={!anchorId} onClick={() => setStep(1)}>Continue</Button>
          </div>
        )}

        {step === 1 && anchor && (
          <div>
            <h2 className="font-bold text-boosta-navy mb-1">How much do you need?</h2>
            <p className="text-sm text-slate-500 mb-4">
              Available with {anchor.name}: <span className="font-semibold text-boosta-navy">{formatKES(anchor.availableLimit)}</span>
            </p>

            {onHold && (
              <ErrorAlert
                title="This anchor's limit is on hold"
                detail="Your approved limit with this anchor is temporarily unavailable pending a routine check. Try a different anchor, or view details in My Anchors."
              />
            )}
            {!onHold && hasActiveLoan && (
              <ErrorAlert
                title="You already have an active loan here"
                detail="Repay your current loan with this anchor before requesting more, or apply against a different anchor."
              />
            )}

            {!onHold && !hasActiveLoan && (
              <>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ''))}
                  placeholder="0"
                  inputMode="numeric"
                  className="w-full text-3xl font-bold text-boosta-navy px-4 py-4 rounded-xl border border-slate-200 mb-2 focus:outline-none focus:ring-2 focus:ring-boosta-blue"
                />
                {overLimit && (
                  <p className="text-xs text-red-500 mb-3">
                    That's more than your available limit of {formatKES(anchor.availableLimit)}.
                  </p>
                )}
                <div className="flex gap-2 mb-6">
                  {[0.25, 0.5, 1].map((f) => (
                    <button
                      key={f}
                      onClick={() => setAmount(String(Math.floor(anchor.availableLimit * f)))}
                      className="flex-1 py-2 rounded-lg bg-boosta-sky text-boosta-blue text-xs font-semibold"
                    >
                      {f === 1 ? 'Full amount' : `${f * 100}%`}
                    </button>
                  ))}
                </div>
                <Button full disabled={amountNum <= 0 || overLimit} onClick={() => setStep(2)}>Continue</Button>
              </>
            )}
          </div>
        )}

        {step === 2 && anchor && (
          <div>
            <h2 className="font-bold text-boosta-navy mb-1">Tenor and purpose</h2>
            <p className="text-sm text-slate-500 mb-4">Choose a repayment period that matches your trading cycle.</p>

            <p className="text-xs font-semibold text-slate-500 mb-2">Repayment tenor</p>
            <div className="flex gap-2 mb-5 flex-wrap">
              {TENORS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTenor(t)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                    tenor === t ? 'bg-boosta-blue text-white border-boosta-blue' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {t} days
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold text-slate-500 mb-2">Purpose</p>
            <div className="space-y-2 mb-6">
              {PURPOSES.map((p) => (
                <button
                  key={p}
                  onClick={() => setPurpose(p)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm border ${
                    purpose === p ? 'bg-boosta-sky border-boosta-blue text-boosta-navy font-medium' : 'bg-white border-slate-200 text-slate-600'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <Button
              full
              onClick={() =>
                navigate('/loan/review', {
                  state: { anchorId: anchor.id, amount: amountNum, tenor, purpose },
                })
              }
            >
              Review application
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  )
}
