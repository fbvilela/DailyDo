"use client";

import { useActionState, useRef, useEffect, useState } from "react";
import { createTaskTemplate, updateTaskTemplate } from "@/lib/actions/template";

type Child = { id: number; firstName: string };
type Template = {
  id: number;
  childId: number;
  title: string;
  recurrence: string;
  recurrenceDays: string | null;
  isActive: boolean;
};

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function TaskTemplateForm({
  children,
  template,
  onDone,
}: {
  children: Child[];
  template?: Template;
  onDone?: () => void;
}) {
  const action = template ? updateTaskTemplate : createTaskTemplate;
  const [state, formAction, isPending] = useActionState(
    action,
    {} as { error?: string; success?: boolean }
  );
  const formRef = useRef<HTMLFormElement>(null);
  const [recurrence, setRecurrence] = useState(
    template?.recurrence ?? "daily"
  );
  const [selectedDays, setSelectedDays] = useState<number[]>(
    template?.recurrenceDays ? JSON.parse(template.recurrenceDays) : []
  );

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setRecurrence("daily");
      setSelectedDays([]);
      onDone?.();
    }
  }, [state, onDone]);

  const toggleDay = (day: number) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  return (
    <form ref={formRef} action={formAction} className="space-y-3">
      {template && <input type="hidden" name="id" value={template.id} />}

      {!template && (
        <select
          name="childId"
          required
          defaultValue=""
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
        >
          <option value="" disabled>
            Select child...
          </option>
          {children.map((child) => (
            <option key={child.id} value={child.id}>
              {child.firstName}
            </option>
          ))}
        </select>
      )}

      <input
        type="text"
        name="title"
        defaultValue={template?.title}
        placeholder="Task title (e.g., Make bed)"
        required
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
      />

      <div>
        <select
          name="recurrence"
          value={recurrence}
          onChange={(e) => setRecurrence(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
        >
          <option value="daily">Every day</option>
          <option value="weekdays">Weekdays only</option>
          <option value="weekends">Weekends only</option>
          <option value="specific_days">Specific days</option>
        </select>
      </div>

      {recurrence === "specific_days" && (
        <div className="flex gap-1">
          {DAY_LABELS.map((label, i) => (
            <button
              key={i}
              type="button"
              onClick={() => toggleDay(i)}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                selectedDays.includes(i)
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-600 active:bg-gray-200"
              }`}
            >
              {label}
            </button>
          ))}
          <input
            type="hidden"
            name="recurrenceDays"
            value={JSON.stringify(selectedDays)}
          />
        </div>
      )}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white active:bg-green-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : template ? "Save" : "Add Task"}
        </button>
        {template && onDone && (
          <button
            type="button"
            onClick={onDone}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 active:bg-gray-50"
          >
            Cancel
          </button>
        )}
      </div>
      {state.error && <p className="text-sm text-red-500">{state.error}</p>}
    </form>
  );
}
