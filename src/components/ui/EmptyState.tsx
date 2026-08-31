import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export function EmptyState({
  icon: Icon,
  title,
  detail,
  action,
}: {
  icon: LucideIcon
  title: string
  detail: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center text-center py-12 px-6">
      <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-4">
        <Icon className="text-slate-400" size={26} />
      </div>
      <p className="font-semibold text-boosta-navy">{title}</p>
      <p className="text-sm text-slate-500 mt-1 max-w-xs">{detail}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
