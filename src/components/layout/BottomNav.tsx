import { NavLink } from 'react-router-dom'
import { Home, Landmark, Receipt, LifeBuoy } from 'lucide-react'

const items = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/anchors', label: 'Anchors', icon: Landmark },
  { to: '/transactions', label: 'History', icon: Receipt },
  { to: '/support', label: 'Support', icon: LifeBuoy },
]

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-30 bg-white border-t border-slate-200">
      <div className="max-w-3xl mx-auto grid grid-cols-4">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${
                isActive ? 'text-boosta-blue' : 'text-slate-400'
              }`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
