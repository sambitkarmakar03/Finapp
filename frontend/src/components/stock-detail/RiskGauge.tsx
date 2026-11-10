import { fmtVol } from '@/lib/utils'

// Server-safe: props only. Shows where today's GARCH vol sits against the model's Q10/Q50/Q90 forecast.
export function RiskGauge({ value, q10, q50, q90 }: { value: number; q10: number; q50: number; q90: number }) {
  const max = Math.max(value, q90) * 1.15
  const pos = (v: number) => `${Math.min(100, (v / max) * 100)}%`
  return (
    <div>
      <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
        <div className="absolute inset-y-0 left-0 bg-emerald-500/60" style={{ width: pos(q50) }} />
        <div className="absolute inset-y-0 bg-amber-500/60" style={{ left: pos(q50), width: `calc(${pos(q90)} - ${pos(q50)})` }} />
        <div className="absolute inset-y-0 bg-red-500/60" style={{ left: pos(q90), right: 0 }} />
        <div className="absolute inset-y-0 w-1 bg-white" style={{ left: `calc(${pos(value)} - 2px)` }} />
      </div>
      <div className="mt-2 flex justify-between text-xs text-gray-500">
        <span>Q10 {fmtVol(q10)}</span>
        <span>Q50 {fmtVol(q50)}</span>
        <span>Q90 {fmtVol(q90)}</span>
      </div>
      <div className="mt-1 text-xs text-gray-400">GARCH vol now: {fmtVol(value)}</div>
    </div>
  )
}
