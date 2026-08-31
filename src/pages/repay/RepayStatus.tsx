import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { formatKES } from '../../lib/format'
import { useApp } from '../../context/AppContext'

export default function RepayStatus() {
  const location = useLocation()
  const navigate = useNavigate()
  const { loans } = useApp()
  const state = location.state as { outcome: 'SUCCESS'; amount: number } | undefined
  const activeLoan = loans.find((l) => l.status === 'ACTIVE')

  return (
    <AppShell title="Payment status" nav={false}>
      <div className="max-w-sm mx-auto text-center py-8">
        <CheckCircle2 className="mx-auto text-emerald-500 mb-4" size={56} />
        <h1 className="text-xl font-extrabold text-boosta-navy mb-1">Payment successful</h1>
        <p className="text-sm text-slate-500 mb-6">
          {state ? `${formatKES(state.amount)} has been applied to your loan.` : 'Your payment has been applied.'}
        </p>

        <Card className="p-4 mb-6 text-left">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-500">New outstanding balance</span>
            <span className="font-bold text-boosta-navy">{activeLoan ? formatKES(activeLoan.outstandingBalance) : formatKES(0)}</span>
          </div>
          {activeLoan && activeLoan.outstandingBalance === 0 && (
            <p className="text-xs text-emerald-600 font-semibold">This loan is fully paid off 🎉</p>
          )}
        </Card>

        <div className="space-y-2">
          <Button full onClick={() => navigate('/dashboard')}>Back to dashboard</Button>
          <Button full variant="secondary" onClick={() => navigate('/transactions')}>View transaction history</Button>
        </div>
      </div>
    </AppShell>
  )
}
