import type { Severity } from '@/lib/types'
import { SEVERITY_STYLES, cn } from '@/lib/utils'

export function SeverityBadge({ severity }: { severity: Severity }) {
  const s = SEVERITY_STYLES[severity]
  return (
    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', s.badge)}>
      {s.label}
    </span>
  )
}
