export const dynamic = "force-dynamic";

import { getActiveChildren, getDailyTasksInRange } from "@/db/queries";
import { getWeekDates, getTodayDateString, formatDate } from "@/lib/dates";
import { WeekNavigator } from "@/components/dashboard/week-navigator";
import { WeeklyGrid } from "@/components/dashboard/weekly-grid";
import { SummaryStats } from "@/components/dashboard/summary-stats";
import { db } from "@/db";
import { dailyTasks } from "@/db/schema";
import { eq, and, gte, lte, sql } from "drizzle-orm";

type DayStatus = "complete" | "incomplete" | "none" | "future";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  const { week } = await searchParams;
  const today = getTodayDateString();
  const weekStart = week ?? today;
  const weekDates = getWeekDates(weekStart);
  const children = getActiveChildren().all();

  // Get tasks for the week range (read-only, no lazy generation)
  const startDate = weekDates[0];
  const endDate = weekDates[6];
  const weekTasks = getDailyTasksInRange(startDate, endDate).all();

  // Build status map: childId -> date -> status
  const statusMap: Record<number, Record<string, DayStatus>> = {};
  for (const child of children) {
    statusMap[child.id] = {};
    for (const date of weekDates) {
      if (date > today) {
        statusMap[child.id][date] = "future";
        continue;
      }

      const dayTasks = weekTasks.filter(
        (t) => t.childId === child.id && t.date === date
      );

      if (dayTasks.length === 0) {
        statusMap[child.id][date] = "none";
      } else if (dayTasks.every((t) => t.isCompleted)) {
        statusMap[child.id][date] = "complete";
      } else {
        statusMap[child.id][date] = "incomplete";
      }
    }
  }

  // Dollar stats
  const weekTotal = countDollarsInRange(children.map((c) => c.id), startDate, endDate);

  // Month range
  const now = new Date(today);
  const monthStart = formatDate(new Date(now.getFullYear(), now.getMonth(), 1));
  const monthEnd = formatDate(
    new Date(now.getFullYear(), now.getMonth() + 1, 0)
  );
  const monthTotal = countDollarsInRange(children.map((c) => c.id), monthStart, monthEnd);

  // All time
  const allTimeTotal = countAllTimeDollars(children.map((c) => c.id));

  return (
    <div className="p-4">
      <WeekNavigator weekStart={weekStart} />

      <div className="mt-4">
        <WeeklyGrid
          children={children}
          weekDates={weekDates}
          statusMap={statusMap}
        />
      </div>

      <div className="mt-4">
        <SummaryStats
          weekTotal={weekTotal}
          monthTotal={monthTotal}
          allTimeTotal={allTimeTotal}
        />
      </div>
    </div>
  );
}

function countDollarsInRange(childIds: number[], startDate: string, endDate: string): number {
  if (childIds.length === 0) return 0;

  let total = 0;
  for (const childId of childIds) {
    const tasks = db
      .select({
        date: dailyTasks.date,
        total: sql<number>`count(*)`,
        completed: sql<number>`sum(case when ${dailyTasks.isCompleted} then 1 else 0 end)`,
      })
      .from(dailyTasks)
      .where(
        and(
          eq(dailyTasks.childId, childId),
          gte(dailyTasks.date, startDate),
          lte(dailyTasks.date, endDate)
        )
      )
      .groupBy(dailyTasks.date)
      .all();

    for (const row of tasks) {
      if (row.total > 0 && row.completed === row.total) {
        total++;
      }
    }
  }

  return total;
}

function countAllTimeDollars(childIds: number[]): number {
  if (childIds.length === 0) return 0;

  let total = 0;
  for (const childId of childIds) {
    const tasks = db
      .select({
        date: dailyTasks.date,
        total: sql<number>`count(*)`,
        completed: sql<number>`sum(case when ${dailyTasks.isCompleted} then 1 else 0 end)`,
      })
      .from(dailyTasks)
      .where(eq(dailyTasks.childId, childId))
      .groupBy(dailyTasks.date)
      .all();

    for (const row of tasks) {
      if (row.total > 0 && row.completed === row.total) {
        total++;
      }
    }
  }

  return total;
}
