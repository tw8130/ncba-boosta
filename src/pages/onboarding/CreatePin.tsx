import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

export default function CreatePin() {
  const navigate = useNavigate()
  const [pin, setPin] = useState('')
  const [confirm, setConfirm] = useState('')
  const mismatch = confirm.length === 4 && pin !== confirm

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={2} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Create your app PIN</h1>
        <p className="text-sm text-slate-500 mb-6">You'll use this 4-digit PIN to sign in and approve actions.</p>

        <label className="text-xs font-semibold text-slate-500">New PIN</label>
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
          inputMode="numeric"
          className="w-full mt-1 mb-4 px-3 py-2.5 rounded-xl border border-slate-200 text-sm tracking-[0.5em] text-center focus:outline-none focus:ring-2 focus:ring-boosta-blue"
          placeholder="••••"
        />
        <label className="text-xs font-semibold text-slate-500">Confirm PIN</label>
        <input
          value={confirm}
          onChange={(e) => setConfirm(e.target.value.replace(/\D/g, '').slice(0, 4))}
          inputMode="numeric"
          className="w-full mt-1 mb-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm tracking-[0.5em] text-center focus:outline-none focus:ring-2 focus:ring-boosta-blue"
          placeholder="••••"
        />
        {mismatch && <p className="text-xs text-red-500 mb-3">PINs don't match — try again.</p>}

        <Button
          full
          className="mt-4"
          disabled={pin.length < 4 || confirm.length < 4 || mismatch}
          onClick={() => navigate('/profile')}
        >
          Set PIN
        </Button>
      </div>
    </div>
  )
}
