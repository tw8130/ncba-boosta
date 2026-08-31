import { useNavigate } from 'react-router-dom'
import { Plus, Landmark } from 'lucide-react'
import { AppShell } from '../components/layout/AppShell'
import { AnchorCard } from '../components/domain/AnchorCard'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingState } from '../components/ui/LoadingState'
import { Button } from '../components/ui/Button'
import { useApp } from '../context/AppContext'

export default function Anchors() {
  const navigate = useNavigate()
  const { anchors, loading } = useApp()

  return (
    <AppShell title="My Anchors">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">Suppliers you can finance stock with.</p>
        <Button variant="secondary" onClick={() => navigate('/select-anchor')} className="flex items-center gap-1.5 !px-3 !py-2">
          <Plus size={14} /> Add anchor
        </Button>
      </div>

      {loading ? (
        <LoadingState />
      ) : anchors.length === 0 ? (
        <EmptyState
          icon={Landmark}
          title="No anchors yet"
          detail="Add the suppliers you trade with to see your available financing per anchor."
          action={<Button onClick={() => navigate('/select-anchor')}>Add an anchor</Button>}
        />
      ) : (
        <div className="space-y-3 max-w-xl">
          {anchors.map((a) => (
            <AnchorCard
              key={a.id}
              anchor={a}
              onClick={() => navigate(`/loan/apply?anchor=${a.id}`)}
            />
          ))}
        </div>
      )}
    </AppShell>
  )
}
