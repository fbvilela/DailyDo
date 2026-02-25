import { db } from "@/db";
import { taskTemplates, dailyTasks } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { getDayOfWeek } from "./dates";

export async function ensureTasksGenerated(
  date: string,
  childId: number
): Promise<void> {
  // Check if tasks already exist for this child + date
  const existing = db
    .select({ id: dailyTasks.id })
    .from(dailyTasks)
    .where(and(eq(dailyTasks.childId, childId), eq(dailyTasks.date, date)))
    .all();

  if (existing.length > 0) return;

  // Get active templates for this child
  const templates = db
    .select()
    .from(taskTemplates)
    .where(
      and(
        eq(taskTemplates.childId, childId),
        eq(taskTemplates.isActive, true)
      )
    )
    .all();

  const dayOfWeek = getDayOfWeek(date);
  const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  const matchingTemplates = templates.filter((t) => {
    switch (t.recurrence) {
      case "daily":
        return true;
      case "weekdays":
        return isWeekday;
      case "weekends":
        return isWeekend;
      case "specific_days": {
        if (!t.recurrenceDays) return false;
        const days: number[] = JSON.parse(t.recurrenceDays);
        return days.includes(dayOfWeek);
      }
      default:
        return false;
    }
  });

  if (matchingTemplates.length === 0) return;

  // Bulk insert in a transaction
  db.transaction((tx) => {
    for (const template of matchingTemplates) {
      tx.insert(dailyTasks)
        .values({
          childId,
          taskTemplateId: template.id,
          title: template.title,
          date,
          isCompleted: false,
        })
        .run();
    }
  });
}

export async function ensureAllTasksGenerated(
  date: string,
  childIds: number[]
): Promise<void> {
  for (const childId of childIds) {
    await ensureTasksGenerated(date, childId);
  }
}
