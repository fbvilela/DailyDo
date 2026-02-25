export const dynamic = "force-dynamic";

import { getActiveChildren, getDailyTasksForChildAndDate } from "@/db/queries";
import { ensureAllTasksGenerated } from "@/lib/task-generator";
import { DatePicker } from "@/components/daily/date-picker";
import { TaskCheckbox } from "@/components/daily/task-checkbox";
import { DollarIndicator } from "@/components/daily/dollar-indicator";
import { AddAdHocTask } from "@/components/daily/add-adhoc-task";
import Link from "next/link";

export default async function DayPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const children = await getActiveChildren();

  // Lazy generate tasks for all children on this date
  await ensureAllTasksGenerated(
    date,
    children.map((c) => c.id)
  );

  // Fetch tasks per child
  const childData = await Promise.all(
    children.map(async (child) => {
      const tasks = await getDailyTasksForChildAndDate(child.id, date);
      const completedTasks = tasks.filter((t) => t.isCompleted).length;
      return {
        child,
        tasks,
        completedTasks,
        totalTasks: tasks.length,
        allCompleted: tasks.length > 0 && completedTasks === tasks.length,
      };
    })
  );

  return (
    <div className="p-4">
      <DatePicker date={date} />

      {children.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-gray-400">No children set up yet.</p>
          <Link
            href="/settings/children"
            className="mt-2 inline-block text-sm font-medium text-green-600 active:text-green-700"
          >
            Add a child →
          </Link>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {childData.map(({ child, tasks, completedTasks, totalTasks }) => (
            <div key={child.id} className="rounded-lg bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-semibold">{child.firstName}</h2>
                <DollarIndicator
                  totalTasks={totalTasks}
                  completedTasks={completedTasks}
                />
              </div>

              {tasks.length === 0 ? (
                <p className="py-2 text-sm text-gray-400">
                  No tasks for this day.{" "}
                  <Link
                    href="/settings/tasks"
                    className="text-green-600 active:text-green-700"
                  >
                    Add templates
                  </Link>
                </p>
              ) : (
                <div className="-mx-3 divide-y divide-gray-100">
                  {tasks.map((task) => (
                    <TaskCheckbox key={task.id} task={task} date={date} />
                  ))}
                </div>
              )}

              <div className="mt-3 border-t border-gray-100 pt-3">
                <AddAdHocTask childId={child.id} date={date} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
