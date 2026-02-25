"use server";

import { db } from "@/db";
import { taskTemplates } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type ActionState = { error?: string; success?: boolean };

export async function createTaskTemplate(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const childId = Number(formData.get("childId"));
  const title = formData.get("title") as string;
  const recurrence = formData.get("recurrence") as string;
  const recurrenceDaysRaw = formData.get("recurrenceDays") as string;

  if (!title?.trim()) return { error: "Title is required" };
  if (!childId) return { error: "Child is required" };
  if (!recurrence) return { error: "Recurrence is required" };

  const recurrenceDays =
    recurrence === "specific_days" && recurrenceDaysRaw
      ? recurrenceDaysRaw
      : null;

  await db.insert(taskTemplates).values({
    childId,
    title: title.trim(),
    recurrence: recurrence as "daily" | "weekdays" | "weekends" | "specific_days",
    recurrenceDays,
  });

  revalidatePath("/settings/tasks");
  return { success: true };
}

export async function updateTaskTemplate(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = Number(formData.get("id"));
  const title = formData.get("title") as string;
  const recurrence = formData.get("recurrence") as string;
  const recurrenceDaysRaw = formData.get("recurrenceDays") as string;

  if (!title?.trim()) return { error: "Title is required" };

  const recurrenceDays =
    recurrence === "specific_days" && recurrenceDaysRaw
      ? recurrenceDaysRaw
      : null;

  await db
    .update(taskTemplates)
    .set({
      title: title.trim(),
      recurrence: recurrence as "daily" | "weekdays" | "weekends" | "specific_days",
      recurrenceDays,
    })
    .where(eq(taskTemplates.id, id));

  revalidatePath("/settings/tasks");
  return { success: true };
}

export async function toggleTaskTemplateActive(formData: FormData) {
  const id = Number(formData.get("id"));
  const isActive = formData.get("isActive") === "true";

  await db
    .update(taskTemplates)
    .set({ isActive: !isActive })
    .where(eq(taskTemplates.id, id));

  revalidatePath("/settings/tasks");
}

export async function deleteTaskTemplate(formData: FormData) {
  const id = Number(formData.get("id"));

  await db.delete(taskTemplates).where(eq(taskTemplates.id, id));

  revalidatePath("/settings/tasks");
}
