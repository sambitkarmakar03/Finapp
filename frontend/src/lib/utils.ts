import type { Severity } from './types'

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export const fmtPrice = (n: number) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const fmtPct = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}%`
export const fmtVol = (n: number) => `${(n * 100).toFixed(2)}%` // daily vol decimal -> percent
export const fmtZ = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}σ`
export const fmtCompact = (n: number) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
export const fmtTimestamp = (iso: string) => {
  const d = new Date(iso)
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}
export const fmtPValue = (p: number) =>
  p === 0 ? '< 1e-15' : p < 0.001 ? p.toExponential(2) : p.toFixed(4)

export const SEVERITY_STYLES: Record<Severity, { label: string; badge: string; tile: string; bar: string }> = {
  HIGH:     { label: 'High',     badge: 'bg-red-500/15 text-red-300 ring-red-500/40',          tile: 'bg-red-500/20 border-red-500/50',       bar: '#ef4444' },
  MEDIUM:   { label: 'Medium',   badge: 'bg-orange-500/15 text-orange-300 ring-orange-500/40', tile: 'bg-orange-500/20 border-orange-500/50', bar: '#f97316' },
  ELEVATED: { label: 'Elevated', badge: 'bg-yellow-500/15 text-yellow-300 ring-yellow-500/40', tile: 'bg-yellow-500/15 border-yellow-500/40', bar: '#eab308' },
  NORMAL:   { label: 'Normal',   badge: 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30', tile: 'bg-emerald-500/10 border-emerald-500/30', bar: '#10b981' },
}
export const SEVERITY_RANK: Record<Severity, number> = { HIGH: 0, MEDIUM: 1, ELEVATED: 2, NORMAL: 3 }
