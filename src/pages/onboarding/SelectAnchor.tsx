import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'
import { mockAnchors } from '../../mocks/data'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']

export default function SelectAnchor() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string[]>([])

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={0} />
        <div className="flex items-center gap-2 mb-1">
          <Users2 size={18} className="text-boosta-blue" />
          <h1 className="text-xl font-extrabold text-boosta-navy">Which suppliers do you trade with?</h1>
        </div>
        <p className="text-sm text-slate-500 mb-5">
          Select every anchor or supplier you buy stock from. You can add more anchors later from your dashboard.
        </p>

        <div className="space-y-2 mb-6">
          {mockAnchors.map((a) => (
            <button
              key={a.id}
              onClick={() => toggle(a.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border text-left transition-colors ${
                selected.includes(a.id) ? 'border-boosta-blue bg-boosta-sky' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-white border border-slate-200 text-boosta-blue font-bold flex items-center justify-center text-sm">
                {a.logoInitial}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-boosta-navy text-sm">{a.name}</p>
                <p className="text-xs text-slate-500">{a.type === 'ANCHOR' ? 'Anchor' : 'Sub-anchor'}</p>
              </div>
              <div className={`w-5 h-5 rounded-md border-2 ${selected.includes(a.id) ? 'border-boosta-blue bg-boosta-blue' : 'border-slate-300'}`} />
            </button>
          ))}
        </div>

        <Button full disabled={selected.length === 0} onClick={() => navigate('/validate-customer')}>
          Continue with {selected.length || ''} {selected.length === 1 ? 'anchor' : 'anchors'}
        </Button>
      </div>
    </div>
  )
}
