export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center gap-1.5 mb-6">
      {steps.map((label, i) => (
        <div key={label} className="flex-1">
          <div className={`h-1.5 rounded-full ${i <= current ? 'bg-boosta-blue' : 'bg-slate-200'}`} />
        </div>
      ))}
    </div>
  )
}
