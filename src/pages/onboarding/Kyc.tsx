import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, CheckCircle2, CreditCard } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

function UploadRow({ label, icon: Icon, done, onUpload }: { label: string; icon: typeof Camera; done: boolean; onUpload: () => void }) {
  return (
    <button
      onClick={onUpload}
      className="w-full flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white text-left mb-3"
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${done ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
        {done ? <CheckCircle2 size={18} /> : <Icon size={18} />}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-boosta-navy">{label}</p>
        <p className="text-xs text-slate-500">{done ? 'Uploaded' : 'Tap to upload or take a photo'}</p>
      </div>
    </button>
  )
}

export default function Kyc() {
  const navigate = useNavigate()
  const [id, setId] = useState(false)
  const [selfie, setSelfie] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={4} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Upload your KYC documents</h1>
        <p className="text-sm text-slate-500 mb-6">We use this to confirm your identity — it takes less than a minute.</p>

        <UploadRow label="National ID (front & back)" icon={CreditCard} done={id} onUpload={() => setId(true)} />
        <UploadRow label="Take a selfie" icon={Camera} done={selfie} onUpload={() => setSelfie(true)} />

        <Button full className="mt-4" disabled={!id || !selfie} onClick={() => navigate('/business')}>
          Continue
        </Button>
      </div>
    </div>
  )
}
