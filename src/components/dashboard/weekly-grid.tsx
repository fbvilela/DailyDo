import Link from "next/link";
import { getTodayDateString } from "@/lib/dates";

type DayStatus = "complete" | "incomplete" | "none" | "future";
type Child = { id: number; firstName: string };

export function WeeklyGrid({
  children,
  weekDates,
  statusMap,
}: {
  children: Child[];
  weekDates: string[];
  statusMap: Record<number, Record<string, DayStatus>>;
}) {
  const today = getTodayDateString();

  if (children.length === 0) {
    return (
      <p className="py-8 text-center text-gray-400">
        No children set up yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {children.map((child) => (
        <div key={child.id} className="rounded-lg bg-white p-3 shadow-sm">
          <h3 className="mb-2 text-sm font-semibold">{child.firstName}</h3>
          <div className="grid grid-cols-7 gap-1">
            {weekDates.map((date) => {
              const status = statusMap[child.id]?.[date] ?? "none";
              return (
                <Link
                  key={date}
                  href={`/day/${date}`}
                  className="flex h-10 items-center justify-center rounded-lg text-sm active:opacity-70"
                >
                  <StatusIcon status={status} isToday={date === today} />
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function StatusIcon({
  status,
  isToday,
}: {
  status: DayStatus;
  isToday: boolean;
}) {
  const ring = isToday ? "ring-2 ring-green-300" : "";

  switch (status) {
    case "complete":
      return (
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-green-100 ${ring}`}
        >
          <svg
            className="h-4 w-4 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </span>
      );
    case "incomplete":
      return (
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-red-50 ${ring}`}
        >
          <svg
            className="h-4 w-4 text-red-400"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </span>
      );
    case "future":
      return (
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 ${ring}`}
        >
          <span className="h-2 w-2 rounded-full bg-gray-200" />
        </span>
      );
    case "none":
    default:
      return (
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 ${ring}`}
        >
          <span className="text-xs text-gray-300">-</span>
        </span>
      );
  }
}
