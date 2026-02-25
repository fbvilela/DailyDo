import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const children = sqliteTable("children", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  firstName: text("first_name").notNull(),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
  deletedAt: text("deleted_at"),
});

export const taskTemplates = sqliteTable("task_templates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  childId: integer("child_id")
    .notNull()
    .references(() => children.id),
  title: text("title").notNull(),
  recurrence: text("recurrence", {
    enum: ["daily", "weekdays", "weekends", "specific_days"],
  }).notNull(),
  recurrenceDays: text("recurrence_days"), // JSON array of day numbers (0=Sun, 6=Sat)
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at")
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
});

export const dailyTasks = sqliteTable("daily_tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  childId: integer("child_id")
    .notNull()
    .references(() => children.id),
  taskTemplateId: integer("task_template_id").references(
    () => taskTemplates.id
  ),
  title: text("title").notNull(),
  date: text("date").notNull(), // YYYY-MM-DD
  isCompleted: integer("is_completed", { mode: "boolean" })
    .notNull()
    .default(false),
  completedAt: text("completed_at"),
});
