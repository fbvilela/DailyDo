"use client";

import { useActionState, useRef, useEffect } from "react";
import { createChild, updateChild } from "@/lib/actions/child";

type Child = {
  id: number;
  firstName: string;
};

export function ChildForm({
  child,
  onDone,
}: {
  child?: Child;
  onDone?: () => void;
}) {
  const action = child ? updateChild : createChild;
  const [state, formAction, isPending] = useActionState(action, {} as { error?: string; success?: boolean });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      onDone?.();
    }
  }, [state, onDone]);

  return (
    <form ref={formRef} action={formAction} className="flex gap-2">
      {child && <input type="hidden" name="id" value={child.id} />}
      <input
        type="text"
        name="firstName"
        defaultValue={child?.firstName}
        placeholder="Child's name"
        required
        className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
      />
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white active:bg-green-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : child ? "Save" : "Add"}
      </button>
      {child && onDone && (
        <button
          type="button"
          onClick={onDone}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 active:bg-gray-50"
        >
          Cancel
        </button>
      )}
      {state.error && (
        <p className="self-center text-sm text-red-500">{state.error}</p>
      )}
    </form>
  );
}
