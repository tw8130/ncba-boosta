import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export default function SignIn() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('0712 345 678')
  const [pin, setPin] = useState('')
  const [stage, setStage] = useState<'phone' | 'pin'>('phone')

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 bg-slate-50">
      <div className="max-w-sm mx-auto w-full">
        <h1 className="text-2xl font-extrabold text-boosta-navy mb-1">Welcome back</h1>
        <p className="text-sm text-slate-500 mb-6">Sign in to NCBA BOOSTA to continue.</p>

        <Card className="p-5">
          {stage === 'phone' ? (
            <>
              <label className="text-xs font-semibold text-slate-500">Phone number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 mb-4 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-boosta-blue"
              />
              <Button full onClick={() => setStage('pin')}>Continue</Button>
            </>
          ) : (
            <>
              <label className="text-xs font-semibold text-slate-500">Enter your 4-digit PIN</label>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                inputMode="numeric"
                className="w-full mt-1 mb-2 px-3 py-2.5 rounded-xl border border-slate-200 text-sm tracking-[0.5em] text-center focus:outline-none focus:ring-2 focus:ring-boosta-blue"
                placeholder="••••"
              />
              <button className="text-xs text-boosta-blue font-semibold mb-4">Forgot PIN?</button>
              <Button full disabled={pin.length < 4} onClick={() => navigate('/dashboard')}>Sign in</Button>
            </>
          )}
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          New to NCBA BOOSTA? <button className="text-boosta-blue font-semibold" onClick={() => navigate('/sign-up')}>Sign up</button>
        </p>
      </div>
    </div>
  )
}
