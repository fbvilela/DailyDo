"use server";

import { db } from "@/db";
import { dailyTasks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function toggleDailyTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const isCompleted = formData.get("isCompleted") === "true";
  const date = formData.get("date") as string;

  db.update(dailyTasks)
    .set({
      isCompleted: !isCompleted,
      completedAt: !isCompleted ? new Date().toISOString() : null,
    })
    .where(eq(dailyTasks.id, id))
    .run();

  revalidatePath(`/day/${date}`);
}

type ActionState = { error?: string; success?: boolean };

export async function addAdHocTask(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const childId = Number(formData.get("childId"));
  const title = formData.get("title") as string;
  const date = formData.get("date") as string;

  if (!title?.trim()) return { error: "Title is required" };

  db.insert(dailyTasks)
    .values({
      childId,
      title: title.trim(),
      date,
      isCompleted: false,
    })
    .run();

  revalidatePath(`/day/${date}`);
  return { success: true };
}

export async function deleteAdHocTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const date = formData.get("date") as string;

  db.delete(dailyTasks).where(eq(dailyTasks.id, id)).run();

  revalidatePath(`/day/${date}`);
}
