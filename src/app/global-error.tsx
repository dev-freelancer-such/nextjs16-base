"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="text-4xl font-bold">Something went wrong!</h1>
          <p className="text-slate-600">
            {error.message ?? "An unexpected error occurred."}
          </p>
          <button
            onClick={reset}
            className="mt-4 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
