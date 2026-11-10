'use client'
import Link from 'next/link'
import { useAlerts, useUniverse } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { fmtTimestamp, fmtVol } from '@/lib/utils'

export function TopRiskPanel() {
  const { tickers, isLoading, error } = useUniverse()
  const { alerts } = useAlerts()
  // Rank by how close GARCH vol is to the Q90 ceiling (1.0 = at the ceiling)
  const top = [...tickers].sort((a, b) => b.garch_vol / b.q90 - a.garch_vol / a.q90).slice(0, 5)

  return (
    <Card title="Top risk" subtitle="Closest to their Q90 volatility ceiling">
      <DataState isLoading={isLoading} error={error} className="h-56 w-full">
        <ul className="divide-y divide-white/5">
          {top.map((t) => (
            <li key={t.ticker} className="flex items-center justify-between py-2 text-sm">
              <Link href={`/stocks/${t.ticker}`} className="font-medium hover:underline">{t.ticker}</Link>
              <span className="text-gray-400">
                {fmtVol(t.garch_vol)} / {fmtVol(t.q90)} ({Math.round((t.garch_vol / t.q90) * 100)}%)
              </span>
              <SeverityBadge severity={t.severity} />
            </li>
          ))}
        </ul>
        {alerts.length > 0 && (
          <div className="mt-4 border-t border-white/10 pt-3">
            <div className="mb-1 text-xs text-gray-500">Latest alerts</div>
            {alerts.slice(0, 3).map((a) => (
              <div key={a.id} className="flex justify-between py-1 text-xs text-gray-400">
                <span>{a.ticker} · {a.severity.toLowerCase()}</span>
                <span>{fmtTimestamp(a.created_at)}</span>
              </div>
            ))}
          </div>
        )}
      </DataState>
    </Card>
  )
}
