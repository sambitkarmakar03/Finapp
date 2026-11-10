'use client'
import Link from 'next/link'
import { useTicker } from '@/lib/hooks'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/skeleton'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { cn, fmtCompact, fmtPct, fmtPrice, fmtVol, fmtZ } from '@/lib/utils'
import { RiskGauge } from './RiskGauge'
import { FanChart } from './FanChart'
import { PriceTrendChart } from './PriceTrendChart'
import { VolumeZscoreChart } from './VolumeZscoreChart'

export function StockDetail({ symbol }: { symbol: string }) {
  const { ticker: t, isLoading, error } = useTicker(symbol)

  if (isLoading) return <Skeleton className="h-40 w-full rounded-xl" />
  if (error || !t) {
    return (
      <Card>
        <p className="text-gray-300">Could not load {symbol}.</p>
        <Link href="/stocks" className="mt-2 inline-block text-sm text-blue-400 hover:underline">← Back to stocks</Link>
      </Card>
    )
  }

  const stats = [
    ['Day high', fmtPrice(t.high)], ['Day low', fmtPrice(t.low)], ['Volume', fmtCompact(t.volume)],
    ['Realised vol', fmtVol(t.rolling_vol)], ['GARCH vol', fmtVol(t.garch_vol)], ['Volume Z', fmtZ(t.volume_zscore)],
  ]

  return (
    <div className="space-y-4">
      <Link href="/stocks" className="text-sm text-blue-400 hover:underline">← All stocks</Link>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{t.ticker}</h1>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-xl">{fmtPrice(t.price)}</span>
              <span className={cn('text-sm', t.change_pct >= 0 ? 'text-emerald-400' : 'text-red-400')}>{fmtPct(t.change_pct)}</span>
            </div>
          </div>
          <SeverityBadge severity={t.severity} />
        </div>
        <p className="mt-3 text-sm text-gray-400">{t.reason}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map(([k, v]) => (
            <div key={k}>
              <div className="text-xs text-gray-500">{k}</div>
              <div className="text-sm font-medium">{v}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Risk gauge" subtitle="GARCH volatility vs the model's quantile forecast">
        <RiskGauge value={t.garch_vol} q10={t.q10} q50={t.q50} q90={t.q90} />
      </Card>
      <FanChart symbol={t.ticker} />
      <div className="grid gap-4 lg:grid-cols-2">
        <PriceTrendChart symbol={t.ticker} />
        <VolumeZscoreChart symbol={t.ticker} />
      </div>
    </div>
  )
}
