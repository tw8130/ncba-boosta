import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

export default function SignUp() {
  const navigate = useNavigate()
  const [phone, setPhone] = useState('')

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 bg-slate-50">
      <div className="max-w-sm mx-auto w-full">
        <h1 className="text-2xl font-extrabold text-boosta-navy mb-1">Create your account</h1>
        <p className="text-sm text-slate-500 mb-6">We'll send a verification code to confirm it's you.</p>
        <Card className="p-5">
          <label className="text-xs font-semibold text-slate-500">Phone number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="07XX XXX XXX"
            className="w-full mt-1 mb-4 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-boosta-blue"
          />
          <Button full disabled={phone.length < 9} onClick={() => navigate('/select-anchor')}>
            Send verification code
          </Button>
        </Card>
        <p className="text-center text-xs text-slate-400 mt-6">
          Already registered? <button className="text-boosta-blue font-semibold" onClick={() => navigate('/sign-in')}>Sign in</button>
        </p>
      </div>
    </div>
  )
}
