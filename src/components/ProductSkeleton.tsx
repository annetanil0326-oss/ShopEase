export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      role="status"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="animate-pulse">
          <div className="aspect-[4/3] w-full rounded-lg bg-canvas-100" />
          <div className="mt-3 space-y-2">
            <div className="h-3 w-20 rounded bg-canvas-200" />
            <div className="h-4 w-3/4 rounded bg-canvas-200" />
            <div className="flex items-center justify-between pt-1">
              <div className="h-4 w-16 rounded bg-canvas-200" />
              <div className="h-3 w-12 rounded bg-canvas-200" />
            </div>
          </div>
        </div>
      ))}
      <span className="sr-only">Loading products…</span>
    </div>
  );
}
