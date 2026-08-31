import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'

export default function Splash() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-boosta-navy text-white flex flex-col justify-between px-6 py-10">
      <div />
      <div>
        <p className="text-sm text-blue-200 font-medium mb-2">NCBA</p>
        <h1 className="text-4xl font-extrabold leading-tight mb-3">NCBA BOOSTA</h1>
        <p className="text-blue-100 text-sm max-w-sm">
          Working capital for your business, from suppliers you already trade with.
          Apply, get funded, and repay — all from your phone.
        </p>
      </div>
      <div className="space-y-3">
        <Button full onClick={() => navigate('/sign-up')}>Get started</Button>
        <Button full variant="secondary" onClick={() => navigate('/sign-in')}>I already have an account</Button>
      </div>
    </div>
  )
}
