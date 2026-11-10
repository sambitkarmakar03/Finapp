'use client'
import Link from 'next/link'
import { useUniverse } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'
import { SEVERITY_STYLES, cn, fmtVol } from '@/lib/utils'

export function VolatilityHeatmap() {
  const { tickers, isLoading, error } = useUniverse()
  return (
    <Card title="Volatility heatmap" subtitle="GARCH conditional volatility, coloured by severity">
      <DataState isLoading={isLoading} error={error} className="h-56 w-full">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {tickers.map((t) => (
            <Link
              key={t.ticker}
              href={`/stocks/${t.ticker}`}
              className={cn('rounded-lg border p-2 text-center hover:brightness-125', SEVERITY_STYLES[t.severity].tile)}
              title={t.reason}
            >
              <div className="text-sm font-semibold">{t.ticker}</div>
              <div className="text-xs text-gray-300">{fmtVol(t.garch_vol)}</div>
            </Link>
          ))}
        </div>
      </DataState>
    </Card>
  )
}
