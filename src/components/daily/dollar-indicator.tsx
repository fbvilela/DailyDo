export function DollarIndicator({
  totalTasks,
  completedTasks,
}: {
  totalTasks: number;
  completedTasks: number;
}) {
  const allDone = totalTasks > 0 && completedTasks === totalTasks;

  if (totalTasks === 0) {
    return (
      <span className="text-xs text-gray-400">No tasks</span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span
        className={`rounded-full px-2.5 py-0.5 text-sm font-bold ${
          allDone
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-400"
        }`}
      >
        $1
      </span>
      {!allDone && (
        <span className="text-xs text-gray-400">
          {completedTasks}/{totalTasks}
        </span>
      )}
    </div>
  );
}
