import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Settings</h1>
      <div className="mt-4 space-y-2">
        <Link
          href="/settings/children"
          className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm active:bg-gray-50"
        >
          <span className="font-medium">Children</span>
          <ChevronRight />
        </Link>
        <Link
          href="/settings/tasks"
          className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm active:bg-gray-50"
        >
          <span className="font-medium">Task Templates</span>
          <ChevronRight />
        </Link>
      </div>
    </div>
  );
}

function ChevronRight() {
  return (
    <svg
      className="h-5 w-5 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 4.5l7.5 7.5-7.5 7.5"
      />
    </svg>
  );
}
