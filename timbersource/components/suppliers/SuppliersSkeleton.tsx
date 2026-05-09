export default function SuppliersSkeleton() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="card p-6 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-parchment-200 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-parchment-200 rounded w-2/3" />
              <div className="h-3.5 bg-parchment-100 rounded w-1/2" />
            </div>
          </div>
          <div className="mt-4 flex gap-4">
            <div className="h-3.5 bg-parchment-100 rounded w-24" />
            <div className="h-3.5 bg-parchment-100 rounded w-20" />
          </div>
          <div className="mt-4 flex gap-2">
            {[1,2,3].map(j => (
              <div key={j} className="h-6 bg-parchment-200 rounded-md w-14" />
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-parchment-100 flex justify-between">
            <div className="h-3.5 bg-parchment-100 rounded w-32" />
            <div className="h-3.5 bg-parchment-200 rounded w-24" />
          </div>
        </div>
      ))}
    </div>
  )
}
