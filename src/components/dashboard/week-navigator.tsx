import Link from "next/link";
import { getWeekDates, formatDayNumber, formatWeekDay, addDays, getTodayDateString } from "@/lib/dates";

export function WeekNavigator({ weekStart }: { weekStart: string }) {
  const weekDates = getWeekDates(weekStart);
  const prevWeek = addDays(weekDates[0], -7);
  const nextWeek = addDays(weekDates[0], 7);
  const today = getTodayDateString();
  const todayWeekDates = getWeekDates(today);
  const isCurrentWeek = weekDates[0] === todayWeekDates[0];

  // Format month/year header
  const startMonth = new Date(weekDates[0]).toLocaleDateString("en-AU", {
    month: "short",
    year: "numeric",
  });

  return (
    <div>
      <div className="flex items-center justify-between">
        <Link
          href={`/dashboard?week=${prevWeek}`}
          className="flex h-10 w-10 items-center justify-center rounded-full active:bg-gray-100"
        >
          <svg
            className="h-5 w-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </Link>

        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold">{startMonth}</h2>
          {!isCurrentWeek && (
            <Link
              href="/dashboard"
              className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 active:bg-green-200"
            >
              This Week
            </Link>
          )}
        </div>

        <Link
          href={`/dashboard?week=${nextWeek}`}
          className="flex h-10 w-10 items-center justify-center rounded-full active:bg-gray-100"
        >
          <svg
            className="h-5 w-5 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </Link>
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs text-gray-400">
        {weekDates.map((d) => (
          <div key={d}>
            <div>{formatWeekDay(d)}</div>
            <div className={d === today ? "font-bold text-green-600" : ""}>
              {formatDayNumber(d)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
