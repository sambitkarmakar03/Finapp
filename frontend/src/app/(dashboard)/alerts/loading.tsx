import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-10 w-1/3" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Skeleton className="h-24" /><Skeleton className="h-24" />
        <Skeleton className="h-24" /><Skeleton className="h-24" />
      </div>
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  )
}
