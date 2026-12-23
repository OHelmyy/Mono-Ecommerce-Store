interface ProductSkeletonProps {
  count?: number
}

export function ProductSkeleton({ count = 8 }: ProductSkeletonProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-surface border border-outline rounded-xs overflow-hidden animate-pulse"
        >
          <div className="aspect-[3/4] bg-surface-container" />
          <div className="p-4 space-y-2 border-t border-outline">
            <div className="h-3 w-16 bg-surface-container" />
            <div className="h-4 w-3/4 bg-surface-container" />
            <div className="h-4 w-1/4 bg-surface-container pt-2" />
          </div>
        </div>
      ))}
    </div>
  )
}
