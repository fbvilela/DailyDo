import Link from "next/link";
import { addDays, formatDisplayDate, getTodayDateString } from "@/lib/dates";

export function DatePicker({ date }: { date: string }) {
  const prevDate = addDays(date, -1);
  const nextDate = addDays(date, 1);
  const today = getTodayDateString();
  const isToday = date === today;

  return (
    <div className="flex items-center justify-between">
      <Link
        href={`/day/${prevDate}`}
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

      <div className="text-center">
        <h1 className="text-lg font-bold">
          {isToday ? "Today" : formatDisplayDate(date)}
        </h1>
        {isToday && (
          <p className="text-xs text-gray-400">{formatDisplayDate(date)}</p>
        )}
      </div>

      <div className="flex items-center gap-1">
        {!isToday && (
          <Link
            href={`/day/${today}`}
            className="mr-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 active:bg-green-200"
          >
            Today
          </Link>
        )}
        <Link
          href={`/day/${nextDate}`}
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
    </div>
  );
}
