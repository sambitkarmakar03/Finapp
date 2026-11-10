import { AlertFeed } from '@/components/alerts/AlertFeed'
import { AlertHistory } from '@/components/alerts/AlertHistory'

export default function AlertsPage() {
  return (
    <>
      <h1 className="text-xl font-semibold">Alerts</h1>
      <AlertFeed />
      <AlertHistory />
    </>
  )
}
