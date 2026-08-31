import { useNavigate } from 'react-router-dom'
import { Wallet, RefreshCcw, Banknote, TrendingUp, Receipt, LifeBuoy, ChevronRight } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { Card } from '../components/ui/Card'
import { LimitCard } from '../components/domain/LimitCard'
import { AnchorCard } from '../components/domain/AnchorCard'
import { LoanCard } from '../components/domain/LoanCard'
import { LoadingState } from '../components/ui/LoadingState'
import { useApp } from '../context/AppContext'

const actions = [
  { to: '/loan/apply', label: 'Apply for financing', icon: Wallet },
  { to: '/loan/apply', label: 'Use remaining limit', icon: RefreshCcw },
  { to: '/repay', label: 'Repay loan', icon: Banknote },
  { to: '/limit-review', label: 'Improve / review limit', icon: TrendingUp },
  { to: '/transactions', label: 'View transactions', icon: Receipt },
  { to: '/support', label: 'Help & support', icon: LifeBuoy },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { customer, anchors, loans, loading } = useApp()

  if (loading || !customer) {
    return (
      <AppShell title="My Boosta">
        <LoadingState label="Loading your dashboard…" />
      </AppShell>
    )
  }

  const totalApproved = anchors.reduce((s, a) => s + a.approvedLimit, 0)
  const totalUsed = anchors.reduce((s, a) => s + a.usedLimit, 0)
  const totalAvailable = anchors.reduce((s, a) => s + a.availableLimit, 0)
  const activeLoan = loans.find((l) => l.status === 'ACTIVE')
  const activeAnchor = activeLoan ? anchors.find((a) => a.id === activeLoan.anchorId) : undefined

  return (
    <AppShell title="My Boosta">
      <div className="mb-5">
        <p className="text-sm text-slate-500">Welcome back,</p>
        <h1 className="text-xl font-extrabold text-boosta-navy">{customer.fullName.split(' ')[0]}</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <LimitCard totalApproved={totalApproved} totalUsed={totalUsed} totalAvailable={totalAvailable} anchors={anchors} />

          {activeLoan && (
            <div>
              <p className="text-sm font-semibold text-boosta-navy mb-2">Active loan</p>
              <LoanCard loan={activeLoan} anchor={activeAnchor} />
            </div>
          )}

          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-boosta-navy">My anchors</p>
              <button onClick={() => navigate('/anchors')} className="text-xs font-semibold text-boosta-blue flex items-center gap-0.5">
                View all <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-2">
              {anchors.slice(0, 2).map((a) => (
                <AnchorCard key={a.id} anchor={a} onClick={() => navigate('/anchors')} />
              ))}
            </div>
          </Card>
        </div>

        <div>
          <p className="text-sm font-semibold text-boosta-navy mb-2">Quick actions</p>
          <Card className="p-2">
            {actions.map(({ to, label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => navigate(to)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-left"
              >
                <div className="w-9 h-9 rounded-full bg-boosta-sky text-boosta-blue flex items-center justify-center shrink-0">
                  <Icon size={16} />
                </div>
                <span className="flex-1 text-sm font-medium text-boosta-navy">{label}</span>
                <ChevronRight size={16} className="text-slate-300" />
              </button>
            ))}
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
