'use client'
import Link from 'next/link'
import { useUniverse } from '@/lib/hooks'
import { fmtPct, fmtPrice } from '@/lib/utils'

export function TickerBanner() {
  const { tickers, isLoading } = useUniverse()
  if (isLoading || tickers.length === 0) return null
  return (
    <div className="flex gap-6 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm">
      {tickers.map((t) => (
        <Link key={t.ticker} href={`/stocks/${t.ticker}`} className="flex shrink-0 items-center gap-2 hover:opacity-80">
          <span className="font-medium">{t.ticker}</span>
          <span className="text-gray-400">{fmtPrice(t.price)}</span>
          <span className={t.change_pct >= 0 ? 'text-emerald-400' : 'text-red-400'}>{fmtPct(t.change_pct)}</span>
        </Link>
      ))}
    </div>
  )
}
