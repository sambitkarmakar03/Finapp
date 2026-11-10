'use client'
import { useUniverse } from '@/lib/hooks'
import { fmtTimestamp } from '@/lib/utils'

export function Topbar() {
  const { marketOpen, asOf } = useUniverse()

  return (
    <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm">
      <div className="flex items-center gap-4">
        <span className={marketOpen ? 'text-emerald-400' : 'text-gray-500'}>
          {marketOpen ? '● Market Open' : '○ Market Closed'}
        </span>
        <span className="text-xs text-gray-500">
          Last updated: {asOf ? fmtTimestamp(asOf) : 'Updating...'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-gray-400">Demo Analyst</span>
      </div>
    </header>
  )
}
