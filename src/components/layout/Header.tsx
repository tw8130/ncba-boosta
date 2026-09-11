import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function Header({ title, back = false }: { title: string; back?: boolean }) {
  const navigate = useNavigate()
  const { notifications } = useApp()
  const unread = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-3xl mx-auto flex items-center gap-3 px-4 py-3">
        {back && (
          <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-slate-500 hover:text-boosta-navy" aria-label="Back">
            <ArrowLeft size={20} />
          </button>
        )}
        <h1 className="flex-1 font-bold text-boosta-navy text-base truncate">{title}</h1>
        <button onClick={() => navigate('/notifications')} className="relative p-1 text-slate-500 hover:text-boosta-navy" aria-label="Notifications">
          <Bell size={20} />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
              {unread}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
