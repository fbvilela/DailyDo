"use client";

import { useOptimistic } from "react";
import { toggleDailyTask } from "@/lib/actions/daily-task";

type Task = {
  id: number;
  title: string;
  isCompleted: boolean;
  taskTemplateId: number | null;
};

export function TaskCheckbox({ task, date }: { task: Task; date: string }) {
  const [optimisticCompleted, setOptimisticCompleted] = useOptimistic(
    task.isCompleted,
    (_current, newValue: boolean) => newValue
  );

  return (
    <form
      action={async (formData) => {
        setOptimisticCompleted(!task.isCompleted);
        await toggleDailyTask(formData);
      }}
    >
      <input type="hidden" name="id" value={task.id} />
      <input type="hidden" name="isCompleted" value={String(task.isCompleted)} />
      <input type="hidden" name="date" value={date} />
      <button
        type="submit"
        className="flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left active:bg-gray-50"
      >
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
            optimisticCompleted
              ? "border-green-500 bg-green-500"
              : "border-gray-300"
          }`}
        >
          {optimisticCompleted && (
            <svg
              className="h-3.5 w-3.5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          )}
        </span>
        <span
          className={`text-sm ${
            optimisticCompleted ? "text-gray-400 line-through" : "text-gray-900"
          }`}
        >
          {task.title}
        </span>
      </button>
    </form>
  );
}
