"use client";

import { useActionState, useRef, useEffect } from "react";
import { addAdHocTask } from "@/lib/actions/daily-task";

export function AddAdHocTask({
  childId,
  date,
}: {
  childId: number;
  date: string;
}) {
  const [state, formAction, isPending] = useActionState(
    addAdHocTask,
    {} as { error?: string; success?: boolean }
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex gap-2">
      <input type="hidden" name="childId" value={childId} />
      <input type="hidden" name="date" value={date} />
      <input
        type="text"
        name="title"
        placeholder="Add a task..."
        required
        className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-600 active:bg-gray-200 disabled:opacity-50"
      >
        +
      </button>
    </form>
  );
}
