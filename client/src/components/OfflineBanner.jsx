import { WifiOff } from 'lucide-react'
import { useLearning } from '../context/LearningContext'

export default function OfflineBanner() {
  const { pendingSync } = useLearning()
  if (navigator.onLine) return null
  return (
    <div className="bg-amber-100 px-4 py-2 text-center text-sm font-bold text-amber-900">
      <WifiOff className="mr-2 inline h-4 w-4" />
      {pendingSync.length ? 'You are offline. Your learning is kept on this phone.' : 'You are offline. Saved lessons still work.'}
    </div>
  )
}
