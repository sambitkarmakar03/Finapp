'use client'
import { useAnalytics } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'
import { cn, fmtPValue } from '@/lib/utils'

export function DMTestTable() {
  const { dmPerTicker, isLoading, error } = useAnalytics()
  return (
    <Card title="Diebold–Mariano tests" subtitle="Per-ticker forecast comparison (positive statistic favours the hybrid)">
      <DataState isLoading={isLoading} error={error} className="h-64 w-full">
        <div className="max-h-96 overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-[#0b0f17]">
              <tr className="border-b border-white/10 text-left text-xs text-gray-500">
                <th className="px-2 py-2 font-medium">Ticker</th>
                <th className="px-2 py-2 text-right font-medium">DM stat</th>
                <th className="px-2 py-2 text-right font-medium">p-value</th>
                <th className="px-2 py-2 font-medium">Winner</th>
              </tr>
            </thead>
            <tbody>
              {dmPerTicker.map((r) => (
                <tr key={r.ticker} className="border-b border-white/5">
                  <td className="px-2 py-2 font-medium">{r.ticker}</td>
                  <td className="px-2 py-2 text-right">{r.dm_stat.toFixed(3)}</td>
                  <td className="px-2 py-2 text-right text-gray-400">{fmtPValue(r.p_value)}</td>
                  <td className={cn('px-2 py-2', r.significant ? 'text-blue-300' : 'text-gray-500')}>{r.winner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </Card>
  )
}
