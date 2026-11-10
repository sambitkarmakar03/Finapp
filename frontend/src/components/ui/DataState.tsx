import { Skeleton } from './skeleton'

export function DataState({
  isLoading, error, className = 'h-48 w-full rounded-xl', children,
}: {
  isLoading: boolean
  error?: unknown
  className?: string
  children: React.ReactNode
}) {
  if (isLoading) return <Skeleton className={className} />
  if (error) return <div className="p-4 text-red-400">Failed to load data. Is the backend running?</div>
  return <>{children}</>
}
