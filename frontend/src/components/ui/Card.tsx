import { cn } from '@/lib/utils'

export function Card({
  title, subtitle, className, children,
}: { title?: string; subtitle?: string; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn('rounded-xl border border-white/10 bg-white/[0.03] p-4', className)}>
      {title && (
        <header className="mb-3">
          <h2 className="text-sm font-semibold text-gray-100">{title}</h2>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  )
}
