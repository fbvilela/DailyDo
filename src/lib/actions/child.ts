"use server";

import { db } from "@/db";
import { children } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type ActionState = { error?: string; success?: boolean };

export async function createChild(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const firstName = formData.get("firstName") as string;

  if (!firstName?.trim()) {
    return { error: "Name is required" };
  }

  await db.insert(children).values({ firstName: firstName.trim() });

  revalidatePath("/settings/children");
  return { success: true };
}

export async function updateChild(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const id = Number(formData.get("id"));
  const firstName = formData.get("firstName") as string;

  if (!firstName?.trim()) {
    return { error: "Name is required" };
  }

  await db
    .update(children)
    .set({ firstName: firstName.trim() })
    .where(eq(children.id, id));

  revalidatePath("/settings/children");
  return { success: true };
}

export async function deleteChild(formData: FormData) {
  const id = Number(formData.get("id"));

  await db
    .update(children)
    .set({ deletedAt: new Date().toISOString() })
    .where(eq(children.id, id));

  revalidatePath("/settings/children");
}
