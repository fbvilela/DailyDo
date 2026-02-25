"use client";

import { useState } from "react";
import {
  toggleTaskTemplateActive,
  deleteTaskTemplate,
} from "@/lib/actions/template";
import { TaskTemplateForm } from "./template-form";

type Child = { id: number; firstName: string };
type Template = {
  id: number;
  childId: number;
  title: string;
  recurrence: string;
  recurrenceDays: string | null;
  isActive: boolean;
  createdAt: string;
};

const RECURRENCE_LABELS: Record<string, string> = {
  daily: "Every day",
  weekdays: "Weekdays",
  weekends: "Weekends",
  specific_days: "Specific days",
};

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatRecurrence(template: Template): string {
  if (template.recurrence === "specific_days" && template.recurrenceDays) {
    const days: number[] = JSON.parse(template.recurrenceDays);
    return days.map((d) => DAY_LABELS[d]).join(", ");
  }
  return RECURRENCE_LABELS[template.recurrence] ?? template.recurrence;
}

export function TaskTemplateList({
  templatesByChild,
  children,
}: {
  templatesByChild: Record<number, Template[]>;
  children: Child[];
}) {
  const [editingId, setEditingId] = useState<number | null>(null);

  if (children.length === 0) {
    return (
      <p className="py-8 text-center text-gray-400">
        Add children first in Settings &gt; Children
      </p>
    );
  }

  const hasTemplates = Object.values(templatesByChild).some(
    (t) => t.length > 0
  );

  if (!hasTemplates) {
    return (
      <p className="py-8 text-center text-gray-400">
        No task templates yet. Add one above!
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {children.map((child) => {
        const templates = templatesByChild[child.id] ?? [];
        if (templates.length === 0) return null;

        return (
          <div key={child.id}>
            <h3 className="mb-2 text-sm font-semibold text-gray-500">
              {child.firstName}
            </h3>
            <ul className="space-y-2">
              {templates.map((template) => (
                <li
                  key={template.id}
                  className="rounded-lg bg-white p-3 shadow-sm"
                >
                  {editingId === template.id ? (
                    <TaskTemplateForm
                      children={children}
                      template={template}
                      onDone={() => setEditingId(null)}
                    />
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <span
                          className={`font-medium ${!template.isActive ? "text-gray-400 line-through" : ""}`}
                        >
                          {template.title}
                        </span>
                        <span className="ml-2 text-xs text-gray-400">
                          {formatRecurrence(template)}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <form action={toggleTaskTemplateActive}>
                          <input
                            type="hidden"
                            name="id"
                            value={template.id}
                          />
                          <input
                            type="hidden"
                            name="isActive"
                            value={String(template.isActive)}
                          />
                          <button
                            type="submit"
                            className={`rounded px-2 py-1 text-xs ${
                              template.isActive
                                ? "text-green-600 active:bg-green-50"
                                : "text-gray-400 active:bg-gray-100"
                            }`}
                          >
                            {template.isActive ? "On" : "Off"}
                          </button>
                        </form>
                        <button
                          onClick={() => setEditingId(template.id)}
                          className="rounded px-2 py-1 text-xs text-gray-500 active:bg-gray-100"
                        >
                          Edit
                        </button>
                        <form action={deleteTaskTemplate}>
                          <input
                            type="hidden"
                            name="id"
                            value={template.id}
                          />
                          <button
                            type="submit"
                            className="rounded px-2 py-1 text-xs text-red-500 active:bg-red-50"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
