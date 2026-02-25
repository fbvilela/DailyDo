export const dynamic = "force-dynamic";

import { getActiveChildren, getTaskTemplatesForChild } from "@/db/queries";
import { TaskTemplateForm } from "@/components/settings/template-form";
import { TaskTemplateList } from "@/components/settings/template-list";
import Link from "next/link";

export default async function TasksSettingsPage() {
  const children = await getActiveChildren();

  const templatesByChild: Record<number, Awaited<ReturnType<typeof getTaskTemplatesForChild>>> = {};
  for (const child of children) {
    templatesByChild[child.id] = await getTaskTemplatesForChild(child.id);
  }

  return (
    <div className="p-4">
      <div className="mb-4 flex items-center gap-2">
        <Link
          href="/settings"
          className="rounded p-1 text-gray-500 active:bg-gray-100"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </Link>
        <h1 className="text-xl font-bold">Task Templates</h1>
      </div>

      {children.length > 0 && (
        <div className="mb-4 rounded-lg bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold text-gray-500">
            New Template
          </h2>
          <TaskTemplateForm children={children} />
        </div>
      )}

      <TaskTemplateList templatesByChild={templatesByChild} children={children} />
    </div>
  );
}
