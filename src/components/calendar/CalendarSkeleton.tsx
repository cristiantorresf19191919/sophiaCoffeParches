import { Skeleton } from '@/components/ui/skeleton'

export function CalendarSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 bg-card p-4">
      <Skeleton className="mb-4 h-6 w-48" />
      <div className="space-y-3">
        <div className="flex justify-between">
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-8" />
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={`weekday-${i}`} className="h-8 w-full" />
          ))}
        </div>
        {Array.from({ length: 5 }).map((_, row) => (
          <div key={`row-${row}`} className="grid grid-cols-7 gap-1">
            {Array.from({ length: 7 }).map((_, col) => (
              <Skeleton key={`cell-${row}-${col}`} className="h-8 w-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
