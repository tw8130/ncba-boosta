import { useState } from 'react'
import { Receipt } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Card } from '../components/ui/Card'
import { TransactionRow } from '../components/domain/TransactionRow'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingState } from '../components/ui/LoadingState'
import { useApp } from '../context/AppContext'
import type { TransactionType } from '../types'

const FILTERS: { id: TransactionType | 'ALL'; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'DISBURSEMENT', label: 'Loans' },
  { id: 'REPAYMENT', label: 'Repayments' },
  { id: 'PARTIAL_REPAYMENT', label: 'Partial' },
  { id: 'FEE', label: 'Fees' },
]

export default function Transactions() {
  const { transactions, anchors, loading } = useApp()
  const [filter, setFilter] = useState<TransactionType | 'ALL'>('ALL')

  const filtered = filter === 'ALL' ? transactions : transactions.filter((t) => t.type === filter)

  return (
    <AppShell title="Transactions">
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border ${
              filter === f.id ? 'bg-boosta-blue text-white border-boosta-blue' : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingState />
      ) : filtered.length === 0 ? (
        <EmptyState icon={Receipt} title="No transactions" detail="Nothing to show for this filter yet." />
      ) : (
        <Card className="p-4 max-w-2xl">
          {filtered.map((t) => (
            <TransactionRow key={t.id} txn={t} anchor={anchors.find((a) => a.id === t.anchorId)} />
          ))}
        </Card>
      )}
    </AppShell>
  )
}
