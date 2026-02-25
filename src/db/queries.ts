import { db } from ".";
import { children, taskTemplates, dailyTasks } from "./schema";
import { eq, and, isNull, gte, lte } from "drizzle-orm";

export function getActiveChildren() {
  return db
    .select()
    .from(children)
    .where(isNull(children.deletedAt))
    .orderBy(children.firstName);
}

export function getChild(id: number) {
  return db
    .select()
    .from(children)
    .where(and(eq(children.id, id), isNull(children.deletedAt)))
    .then((rows) => rows[0] ?? null);
}

export function getTaskTemplatesForChild(childId: number) {
  return db
    .select()
    .from(taskTemplates)
    .where(eq(taskTemplates.childId, childId))
    .orderBy(taskTemplates.title);
}

export function getActiveTaskTemplates() {
  return db
    .select()
    .from(taskTemplates)
    .where(eq(taskTemplates.isActive, true))
    .orderBy(taskTemplates.title);
}

export function getDailyTasksForChildAndDate(childId: number, date: string) {
  return db
    .select()
    .from(dailyTasks)
    .where(and(eq(dailyTasks.childId, childId), eq(dailyTasks.date, date)));
}

export function getDailyTasksForDate(date: string) {
  return db
    .select()
    .from(dailyTasks)
    .where(eq(dailyTasks.date, date))
    .orderBy(dailyTasks.childId, dailyTasks.title);
}

export function getDailyTasksInRange(startDate: string, endDate: string) {
  return db
    .select()
    .from(dailyTasks)
    .where(
      and(gte(dailyTasks.date, startDate), lte(dailyTasks.date, endDate))
    );
}
