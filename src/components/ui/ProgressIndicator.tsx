import { Check } from 'lucide-react'

export interface TimelineStep {
  label: string
  detail?: string
  state: 'done' | 'current' | 'upcoming'
}

export function ProgressIndicator({ steps }: { steps: TimelineStep[] }) {
  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <div key={step.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                step.state === 'done'
                  ? 'bg-boosta-blue text-white'
                  : step.state === 'current'
                    ? 'bg-boosta-sky text-boosta-blue ring-2 ring-boosta-blue'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              {step.state === 'done' ? <Check size={14} /> : <span className="text-[10px] font-bold">{i + 1}</span>}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-0.5 flex-1 min-h-[24px] ${step.state === 'done' ? 'bg-boosta-blue' : 'bg-slate-200'}`} />
            )}
          </div>
          <div className="pb-6">
            <p className={`text-sm font-semibold ${step.state === 'upcoming' ? 'text-slate-400' : 'text-boosta-navy'}`}>
              {step.label}
            </p>
            {step.detail && <p className="text-xs text-slate-500 mt-0.5">{step.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
