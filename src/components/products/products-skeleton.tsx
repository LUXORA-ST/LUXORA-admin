import { Skeleton } from '#/components/ui/skeleton'

export function ProductsSkeleton() {
  return (
    <>
      <div className="hidden divide-y divide-border md:block">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="flex items-center gap-4 px-4 py-4">
            <Skeleton className="h-14 w-12 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-40 max-w-full" />
              <Skeleton className="h-3 w-64 max-w-full" />
            </div>
            <Skeleton className="hidden h-4 w-24 lg:block" />
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="size-9 rounded-lg" />
          </div>
        ))}
      </div>
      <div className="divide-y divide-border md:hidden">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex items-start gap-3 p-4">
            <Skeleton className="h-20 w-16 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
