import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TrendingUp, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'
import { LoadingState } from '../../components/ui/LoadingState'
import { useApp } from '../../context/AppContext'
import { api } from '../../services/api'

const STEPS = ['About', 'Consent', 'Confirm', 'Documents']

export default function LimitReview() {
  const navigate = useNavigate()
  const { anchors } = useApp()
  const [step, setStep] = useState(0)
  const [anchorId, setAnchorId] = useState(anchors[0]?.id ?? '')
  const [consented, setConsented] = useState(false)
  const [otp, setOtp] = useState('')
  const [uploaded, setUploaded] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  async function submit() {
    setSubmitting(true)
    const review = await api.submitLimitReview(anchorId)
    navigate(`/limit-review/status/${review.id}`, { state: review })
  }

  if (submitting) {
    return (
      <AppShell title="Limit review" nav={false}>
        <LoadingState label="Submitting your request…" />
      </AppShell>
    )
  }

  return (
    <AppShell title="Improve / review my limit" back>
      <div className="max-w-md">
        <Stepper steps={STEPS} current={step} />

        {step === 0 && (
          <div>
            <TrendingUp className="text-boosta-blue mb-3" size={28} />
            <h2 className="font-bold text-boosta-navy mb-2">About this review</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Your current limit is based on information available to NCBA. Providing additional business
              information may allow your facility to be reassessed.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              This replaces the need for a physical branch visit — everything can be done from here.
            </p>

            {anchors.length > 1 && (
              <>
                <p className="text-xs font-semibold text-slate-500 mb-2">Which anchor is this review for?</p>
                <div className="space-y-2 mb-6">
                  {anchors.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setAnchorId(a.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium ${
                        anchorId === a.id ? 'border-boosta-blue bg-boosta-sky text-boosta-navy' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {a.name}
                    </button>
                  ))}
                </div>
              </>
            )}

            <Button full onClick={() => setStep(1)}>Continue</Button>
          </div>
        )}

        {step === 1 && (
          <div>
            <ShieldCheck className="text-boosta-blue mb-3" size={28} />
            <h2 className="font-bold text-boosta-navy mb-2">Digital consent</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              By continuing, you allow NCBA to review additional trading and account information for your
              business to reassess your Boosta limit. This does not change your current limit until a decision is made.
            </p>
            <label className="flex items-start gap-2.5 mb-6 cursor-pointer">
              <input type="checkbox" checked={consented} onChange={(e) => setConsented(e.target.checked)} className="mt-1 w-4 h-4" />
              <span className="text-sm text-slate-600">I understand and consent to this review.</span>
            </label>
            <Button full disabled={!consented} onClick={() => setStep(2)}>Continue</Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-bold text-boosta-navy mb-2">Confirm with OTP</h2>
            <p className="text-sm text-slate-600 mb-4">Enter the code sent to your registered phone number to e-sign your consent.</p>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              placeholder="000000"
              className="w-full mb-4 px-3 py-2.5 rounded-xl border border-slate-200 text-sm tracking-[0.4em] text-center focus:outline-none focus:ring-2 focus:ring-boosta-blue"
            />
            <Button full disabled={otp.length < 6} onClick={() => setStep(3)}>Confirm</Button>
          </div>
        )}

        {step === 3 && (
          <div>
            <FileText className="text-boosta-blue mb-3" size={28} />
            <h2 className="font-bold text-boosta-navy mb-2">Supporting information (optional)</h2>
            <p className="text-sm text-slate-600 mb-4">
              Uploading a recent M-Pesa or bank statement can help — but it's not required to submit.
            </p>
            <button
              onClick={() => setUploaded(true)}
              className="w-full flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white text-left mb-6"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${uploaded ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                {uploaded ? <CheckCircle2 size={18} /> : <FileText size={18} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-boosta-navy">M-Pesa statement</p>
                <p className="text-xs text-slate-500">{uploaded ? 'Uploaded' : 'Optional — tap to upload'}</p>
              </div>
            </button>

            <Card className="p-4 mb-6 bg-slate-50 border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                NCBA will not calculate or show an exact score — your facility will be reassessed by the NCBA
                credit team and you'll be notified of the outcome here.
              </p>
            </Card>

            <Button full onClick={submit}>Submit review request</Button>
          </div>
        )}
      </div>
    </AppShell>
  )
}
