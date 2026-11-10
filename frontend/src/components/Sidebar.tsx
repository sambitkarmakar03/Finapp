'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: 'Dashboard' },
  { href: '/stocks', label: 'Stocks' },
  { href: '/alerts', label: 'Alerts' },
  { href: '/trends', label: 'Model Trends' },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden w-52 shrink-0 border-r border-white/10 p-4 md:block">
      <div className="mb-6 text-base font-bold tracking-tight">Volatility Analyzer</div>
      <nav className="space-y-1">
        {NAV.map((n) => {
          const active = n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)
          return (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                'block rounded-md px-3 py-2 text-sm',
                active ? 'bg-blue-600/20 text-blue-300' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200',
              )}
            >
              {n.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
