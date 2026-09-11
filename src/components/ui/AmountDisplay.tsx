import { formatKES } from '../../lib/format'

export function AmountDisplay({
  label,
  amount,
  size = 'md',
  muted = false,
}: {
  label: string
  amount: number
  size?: 'sm' | 'md' | 'lg'
  muted?: boolean
}) {
  const sizeClass = size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-xl' : 'text-base'
  return (
    <div>
      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
      <p className={`font-bold ${sizeClass} ${muted ? 'text-slate-400' : 'text-boosta-navy'}`}>
        {formatKES(amount)}
      </p>
    </div>
  )
}
