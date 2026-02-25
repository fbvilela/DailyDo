export default function DashboardLoading() {
  return (
    <div className="animate-pulse p-4">
      {/* Week navigator skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-gray-200" />
        <div className="h-6 w-32 rounded bg-gray-200" />
        <div className="h-10 w-10 rounded-full bg-gray-200" />
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-10 rounded bg-gray-100" />
        ))}
      </div>

      {/* Grid skeleton */}
      <div className="mt-4 space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-lg bg-white p-3 shadow-sm">
            <div className="mb-2 h-4 w-20 rounded bg-gray-200" />
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 }).map((_, j) => (
                <div
                  key={j}
                  className="h-10 rounded-lg bg-gray-100"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Stats skeleton */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-lg bg-white p-3 shadow-sm">
            <div className="mx-auto h-6 w-10 rounded bg-gray-200" />
            <div className="mx-auto mt-1 h-3 w-16 rounded bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
