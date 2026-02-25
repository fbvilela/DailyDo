export default function TasksLoading() {
  return (
    <div className="animate-pulse p-4">
      <div className="mb-4 flex items-center gap-2">
        <div className="h-5 w-5 rounded bg-gray-200" />
        <div className="h-6 w-32 rounded bg-gray-200" />
      </div>
      <div className="mb-4 rounded-lg bg-white p-4 shadow-sm">
        <div className="mb-3 h-4 w-24 rounded bg-gray-200" />
        <div className="space-y-3">
          <div className="h-10 rounded-lg bg-gray-200" />
          <div className="h-10 rounded-lg bg-gray-200" />
          <div className="h-10 rounded-lg bg-gray-200" />
        </div>
      </div>
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-lg bg-white p-3 shadow-sm">
            <div className="h-5 w-40 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
