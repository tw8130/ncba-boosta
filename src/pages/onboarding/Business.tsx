import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, User, Users } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

const entities = [
  { id: 'SOLE_PROPRIETOR', label: 'Sole proprietor', icon: User },
  { id: 'PARTNERSHIP', label: 'Partnership', icon: Users },
  { id: 'LIMITED_COMPANY', label: 'Limited company', icon: Building2 },
] as const

export default function Business() {
  const navigate = useNavigate()
  const [entity, setEntity] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={5} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">What type of business do you run?</h1>
        <p className="text-sm text-slate-500 mb-6">This determines which documents we'll need next.</p>

        <div className="space-y-2 mb-6">
          {entities.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setEntity(id)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left ${
                entity === id ? 'border-boosta-blue bg-boosta-sky' : 'border-slate-200 bg-white'
              }`}
            >
              <Icon size={18} className="text-boosta-blue" />
              <span className="text-sm font-semibold text-boosta-navy">{label}</span>
            </button>
          ))}
        </div>

        <label className="text-xs font-semibold text-slate-500">Business name</label>
        <input
          defaultValue="Macharia General Traders"
          className="w-full mt-1 mb-4 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-boosta-blue"
        />

        <Button full disabled={!entity} onClick={() => navigate('/business-documents')}>Continue</Button>
      </div>
    </div>
  )
}
