import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

export function ErrorAlert({
  title,
  detail,
  action,
}: {
  title: string
  detail: string
  action?: ReactNode
}) {
  return (
    <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex gap-3">
      <AlertTriangle className="text-red-500 shrink-0" size={20} />
      <div className="flex-1">
        <p className="font-semibold text-red-800 text-sm">{title}</p>
        <p className="text-red-700 text-sm mt-0.5">{detail}</p>
        {action && <div className="mt-3">{action}</div>}
      </div>
    </div>
  )
}
