export const dynamic = "force-dynamic";

import { getActiveChildren } from "@/db/queries";
import { ChildForm } from "@/components/settings/child-form";
import { ChildList } from "@/components/settings/child-list";
import Link from "next/link";

export default async function ChildrenSettingsPage() {
  const children = await getActiveChildren();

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
        <h1 className="text-xl font-bold">Children</h1>
      </div>

      <div className="mb-4">
        <ChildForm />
      </div>

      <ChildList children={children} />
    </div>
  );
}
