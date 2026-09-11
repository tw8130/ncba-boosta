import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, FileText } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Stepper } from '../../components/ui/Stepper'
import { LoadingState } from '../../components/ui/LoadingState'

const STEPS = ['Anchors', 'Verify', 'PIN', 'Profile', 'KYC', 'Business', 'Documents']
const DOCS = ['Business permit / license', 'KRA PIN certificate', 'Latest M-Pesa or bank statement (optional)']

export default function BusinessDocuments() {
  const navigate = useNavigate()
  const [uploaded, setUploaded] = useState<string[]>([])
  const [submitting, setSubmitting] = useState(false)

  function toggle(doc: string) {
    setUploaded((prev) => (prev.includes(doc) ? prev : [...prev, doc]))
  }

  function submit() {
    setSubmitting(true)
    setTimeout(() => navigate('/dashboard'), 1600)
  }

  if (submitting) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <LoadingState label="Setting up your NCBA BOOSTA profile…" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      <div className="max-w-sm mx-auto">
        <Stepper steps={STEPS} current={6} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Business documents</h1>
        <p className="text-sm text-slate-500 mb-6">Upload the documents below to complete your profile.</p>

        {DOCS.map((doc) => (
          <button
            key={doc}
            onClick={() => toggle(doc)}
            className="w-full flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white text-left mb-3"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${uploaded.includes(doc) ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
              {uploaded.includes(doc) ? <CheckCircle2 size={18} /> : <FileText size={18} />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-boosta-navy">{doc}</p>
              <p className="text-xs text-slate-500">{uploaded.includes(doc) ? 'Uploaded' : doc.includes('optional') ? 'Optional' : 'Tap to upload'}</p>
            </div>
          </button>
        ))}

        <Button full className="mt-4" disabled={uploaded.length < 2} onClick={submit}>
          Submit profile
        </Button>
      </div>
    </div>
  )
}
