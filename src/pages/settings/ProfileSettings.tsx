import { LogOut, ShieldCheck, User } from 'lucide-react'
import { AppShell } from '../../components/layout/AppShell'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { LoadingState } from '../../components/ui/LoadingState'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { useApp } from '../../context/AppContext'

export default function ProfileSettings() {
  const { customer, loading } = useApp()

  if (loading || !customer) {
    return (
      <AppShell title="Settings">
        <LoadingState />
      </AppShell>
    )
  }

  return (
    <AppShell title="Settings">
      <div className="max-w-md space-y-4">
        <Card className="p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-boosta-sky text-boosta-blue flex items-center justify-center">
            <User size={20} />
          </div>
          <div className="flex-1">
            <p className="font-bold text-boosta-navy">{customer.fullName}</p>
            <p className="text-xs text-slate-500">{customer.businessName}</p>
          </div>
          <StatusBadge label={customer.kycStatus === 'VERIFIED' ? 'Verified' : 'Pending'} tone={customer.kycStatus === 'VERIFIED' ? 'success' : 'warning'} />
        </Card>

        <Card className="p-4">
          <Row label="Phone number" value={customer.phone} />
          <Row label="Email" value={customer.email ?? '—'} />
          <Row label="NCBA account" value={customer.ncbaAccountNumber} />
          <Row label="Member since" value={new Date(customer.memberSince).toLocaleDateString('en-KE', { month: 'long', year: 'numeric' })} />
        </Card>

        <Card className="p-2">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 text-left">
            <ShieldCheck size={18} className="text-boosta-blue" />
            <span className="text-sm font-medium text-boosta-navy">Change PIN</span>
          </button>
        </Card>

        <Button full variant="danger" className="flex items-center justify-center gap-2">
          <LogOut size={16} /> Sign out
        </Button>
      </div>
    </AppShell>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-boosta-navy">{value}</span>
    </div>
  )
}
