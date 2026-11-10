'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useUniverse } from '@/lib/hooks'
import type { TickerData } from '@/lib/types'
import { Card } from '@/components/ui/Card'
import { DataState } from '@/components/ui/DataState'
import { SeverityBadge } from '@/components/ui/SeverityBadge'
import { SEVERITY_RANK, cn, fmtCompact, fmtPct, fmtPrice, fmtVol, fmtZ } from '@/lib/utils'

type SortKey = 'ticker' | 'price' | 'change_pct' | 'garch_vol' | 'q90' | 'volume_zscore' | 'severity'

const COLS: { key: SortKey; label: string; right?: boolean }[] = [
  { key: 'ticker', label: 'Ticker' },
  { key: 'price', label: 'Price', right: true },
  { key: 'change_pct', label: 'Change', right: true },
  { key: 'garch_vol', label: 'GARCH vol', right: true },
  { key: 'q90', label: 'Q90', right: true },
  { key: 'volume_zscore', label: 'Volume Z', right: true },
  { key: 'severity', label: 'Severity' },
]

type NumericKey = Exclude<SortKey, 'ticker' | 'severity'>
function numValue(t: TickerData, k: Exclude<SortKey, 'ticker'>): number {
  return k === 'severity' ? SEVERITY_RANK[t.severity] : t[k as NumericKey]
}

export function StockScreenerTable() {
  const { tickers, isLoading, error } = useUniverse()
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('severity')
  const [asc, setAsc] = useState(true)

  const rows = useMemo(() => {
    const q = query.trim().toUpperCase()
    const filtered = tickers.filter((t) => t.ticker.includes(q))
    return [...filtered].sort((a, b) => {
      const cmp = sortKey === 'ticker' ? a.ticker.localeCompare(b.ticker) : numValue(a, sortKey) - numValue(b, sortKey)
      return asc ? cmp : -cmp
    })
  }, [tickers, query, sortKey, asc])

  const toggle = (k: SortKey) => {
    if (k === sortKey) setAsc(!asc)
    else { setSortKey(k); setAsc(k === 'ticker' || k === 'severity') }
  }

  return (
    <Card>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search ticker…"
        className="mb-3 w-full max-w-xs rounded-md border border-white/10 bg-transparent px-3 py-2 text-sm"
      />
      <DataState isLoading={isLoading} error={error} className="h-96 w-full">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-gray-500">
                {COLS.map((c) => (
                  <th key={c.key} className={cn('cursor-pointer select-none px-2 py-2 font-medium', c.right ? 'text-right' : 'text-left')} onClick={() => toggle(c.key)}>
                    {c.label}{sortKey === c.key ? (asc ? ' ▲' : ' ▼') : ''}
                  </th>
                ))}
                <th className="px-2 py-2 text-right text-xs font-medium text-gray-500">Volume</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.ticker} className="border-b border-white/5 hover:bg-white/[0.03]">
                  <td className="px-2 py-2 font-medium"><Link href={`/stocks/${t.ticker}`} className="hover:underline">{t.ticker}</Link></td>
                  <td className="px-2 py-2 text-right">{fmtPrice(t.price)}</td>
                  <td className={cn('px-2 py-2 text-right', t.change_pct >= 0 ? 'text-emerald-400' : 'text-red-400')}>{fmtPct(t.change_pct)}</td>
                  <td className="px-2 py-2 text-right">{fmtVol(t.garch_vol)}</td>
                  <td className="px-2 py-2 text-right text-gray-400">{fmtVol(t.q90)}</td>
                  <td className="px-2 py-2 text-right">{fmtZ(t.volume_zscore)}</td>
                  <td className="px-2 py-2"><SeverityBadge severity={t.severity} /></td>
                  <td className="px-2 py-2 text-right text-gray-400">{fmtCompact(t.volume)}</td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={8} className="px-2 py-6 text-center text-gray-500">No tickers match “{query}”.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </DataState>
    </Card>
  )
}
