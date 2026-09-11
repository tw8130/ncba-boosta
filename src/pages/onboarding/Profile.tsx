import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="mb-3">
      <label className="text-xs font-semibold text-slate-500">{label}</label>
      <input
        {...rest}
        className="w-full mt-1 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-boosta-blue"
      />
    </div>
  )
}

export default function Profile() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={3} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Update your profile</h1>
        <p className="text-sm text-slate-500 mb-6">As it appears on your national ID.</p>

        <Field label="Full names" defaultValue="Bonface Macharia" />
        <Field label="Date of birth" type="date" defaultValue="1990-05-14" />
        <Field label="National ID" defaultValue="24567891" />
        <Field label="Gender" defaultValue="Male" />
        <Field label="Email (optional)" type="email" placeholder="you@example.com" />

        <Button full className="mt-4" onClick={() => navigate('/kyc')}>Save and continue</Button>
      </div>
    </div>
  )
}
