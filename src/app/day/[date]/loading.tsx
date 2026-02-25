export default function DayLoading() {
  return (
    <div className="animate-pulse p-4">
      {/* Date picker skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-10 w-10 rounded-full bg-gray-200" />
        <div className="h-6 w-32 rounded bg-gray-200" />
        <div className="h-10 w-10 rounded-full bg-gray-200" />
      </div>

      {/* Child cards skeleton */}
      <div className="mt-4 space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div className="h-5 w-24 rounded bg-gray-200" />
              <div className="h-6 w-12 rounded-full bg-gray-200" />
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((j) => (
                <div key={j} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gray-200" />
                  <div className="h-4 w-40 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
