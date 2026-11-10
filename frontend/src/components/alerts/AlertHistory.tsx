'use client'
import { useAlertHistory } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { fmtTimestamp } from '@/lib/utils'

export function AlertHistory() {
  const { history, isLoading, error } = useAlertHistory()
  return (
    <Card title="Alert history" subtitle="Every alert raised since the backend started">
      <DataState isLoading={isLoading} error={error} className="h-48 w-full">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs text-gray-500">
                <th className="px-2 py-2 font-medium">Time</th>
                <th className="px-2 py-2 font-medium">Ticker</th>
                <th className="px-2 py-2 font-medium">Severity</th>
                <th className="px-2 py-2 font-medium">Reason</th>
                <th className="px-2 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id} className="border-b border-white/5">
                  <td className="px-2 py-2 text-gray-400">{fmtTimestamp(h.created_at)}</td>
                  <td className="px-2 py-2 font-medium">{h.ticker}</td>
                  <td className="px-2 py-2"><SeverityBadge severity={h.severity} /></td>
                  <td className="px-2 py-2 text-gray-400">{h.reason}</td>
                  <td className="px-2 py-2 text-gray-400">{h.status}</td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr><td colSpan={5} className="px-2 py-6 text-center text-gray-500">No alerts yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </DataState>
    </Card>
  )
}
