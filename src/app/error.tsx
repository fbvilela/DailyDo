"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center p-4 text-center">
      <div className="mb-4 text-4xl">😕</div>
      <h2 className="mb-2 text-lg font-bold">Something went wrong</h2>
      <p className="mb-4 text-sm text-gray-500">
        {error.message || "An unexpected error occurred."}
      </p>
      <button
        onClick={reset}
        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white active:bg-green-700"
      >
        Try Again
      </button>
    </div>
  );
}
