"use client";

import { useState } from "react";
import { deleteChild } from "@/lib/actions/child";
import { ChildForm } from "./child-form";

type Child = {
  id: number;
  firstName: string;
  createdAt: string;
  deletedAt: string | null;
};

export function ChildList({ children }: { children: Child[] }) {
  const [editingId, setEditingId] = useState<number | null>(null);

  if (children.length === 0) {
    return (
      <p className="py-8 text-center text-gray-400">
        No children added yet. Add one above!
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {children.map((child) => (
        <li
          key={child.id}
          className="rounded-lg bg-white p-3 shadow-sm"
        >
          {editingId === child.id ? (
            <ChildForm
              child={child}
              onDone={() => setEditingId(null)}
            />
          ) : (
            <div className="flex items-center justify-between">
              <span className="font-medium">{child.firstName}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditingId(child.id)}
                  className="rounded px-2 py-1 text-sm text-gray-500 active:bg-gray-100"
                >
                  Edit
                </button>
                <form action={deleteChild}>
                  <input type="hidden" name="id" value={child.id} />
                  <button
                    type="submit"
                    className="rounded px-2 py-1 text-sm text-red-500 active:bg-red-50"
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
  );
}
