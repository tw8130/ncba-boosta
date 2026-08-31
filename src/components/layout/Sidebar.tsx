import { NavLink } from 'react-router-dom'
import { Home, Landmark, Receipt, LifeBuoy, Settings, Wallet } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const items = [
  { to: '/dashboard', label: 'My Boosta', icon: Home },
  { to: '/anchors', label: 'My Anchors', icon: Landmark },
  { to: '/loan/apply', label: 'Apply for financing', icon: Wallet },
  { to: '/transactions', label: 'Transactions', icon: Receipt },
  { to: '/support', label: 'Help & Support', icon: LifeBuoy },
  { to: '/profile/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const { customer } = useApp()
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-boosta-navy text-white min-h-screen px-4 py-6">
      <div className="px-2 mb-8">
        <p className="text-xl font-extrabold tracking-tight">NCBA BOOSTA</p>
        <p className="text-xs text-blue-200 mt-1">Business funding dashboard</p>
      </div>
      <nav className="flex-1 space-y-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? 'bg-white/10 text-white' : 'text-blue-100 hover:bg-white/5'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      {customer && (
        <div className="px-3 py-3 rounded-xl bg-white/5 text-xs">
          <p className="font-semibold text-white">{customer.fullName}</p>
          <p className="text-blue-200 mt-0.5">{customer.businessName}</p>
        </div>
      )}
    </aside>
  )
}
