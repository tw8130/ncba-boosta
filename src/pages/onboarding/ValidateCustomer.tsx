import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

export default function ValidateCustomer() {
  const navigate = useNavigate()
  const [checking, setChecking] = useState(false)
  const [result, setResult] = useState<'existing' | 'new' | null>(null)

  function runCheck() {
    setChecking(true)
    setTimeout(() => {
      setChecking(false)
      setResult('existing')
    }, 1400)
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={1} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Let's check your NCBA account</h1>
        <p className="text-sm text-slate-500 mb-6">We'll confirm whether you already bank with NCBA.</p>

        {!result && !checking && <Button full onClick={runCheck}>Check my NCBA account</Button>}

        {checking && (
          <div className="flex flex-col items-center py-10 text-slate-500">
            <Loader2 className="animate-spin mb-3" />
            <p className="text-sm">Checking your details…</p>
          </div>
        )}

        {result === 'existing' && (
          <div className="text-center py-6">
            <CheckCircle2 className="mx-auto text-emerald-500 mb-3" size={40} />
            <p className="font-semibold text-boosta-navy">You're already an NCBA customer</p>
            <p className="text-sm text-slate-500 mt-1 mb-6">We found your account — you can continue straight away.</p>
            <Button full onClick={() => navigate('/create-pin')}>Continue</Button>
          </div>
        )}
      </div>
    </div>
  )
}
