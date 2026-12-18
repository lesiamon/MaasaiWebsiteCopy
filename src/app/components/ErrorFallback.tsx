import { useRouteError, isRouteErrorResponse, Link } from "react-router";

export function ErrorFallback() {
  const error = useRouteError();

  const is404 = isRouteErrorResponse(error) && error.status === 404;
  const message = isRouteErrorResponse(error)
    ? error.statusText || error.data
    : error instanceof Error
    ? error.message
    : "An unexpected error occurred.";

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-6">
        <span className="text-4xl">{is404 ? "🌿" : "⚡"}</span>
      </div>

      <p className="uppercase tracking-[0.3em] text-xs text-red-500 mb-3">
        {is404 ? "Not Found" : "Something went wrong"}
      </p>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-[#f5e6d3] mb-3">
        {is404 ? "Page not found" : "This section failed to load"}
      </h1>

      <p className="text-gray-500 dark:text-[#c4956a] max-w-md mb-2">
        {is404
          ? "The trail you followed leads nowhere."
          : "A wild error appeared. Try refreshing, or head back home."}
      </p>

      {!is404 && message && (
        <pre className="mt-2 mb-6 text-xs text-left bg-gray-100 dark:bg-[#3d2215] text-gray-600 dark:text-[#c4956a] rounded-lg px-4 py-3 max-w-lg overflow-auto">
          {message}
        </pre>
      )}

      <div className="flex gap-3 mt-6">
        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-orange-900 text-gray-700 dark:text-[#f5e6d3] hover:bg-gray-50 dark:hover:bg-[#3d2215] transition-colors text-sm"
        >
          Refresh page
        </button>
        <Link
          to="/"
          className="px-5 py-2.5 rounded-full bg-red-700 text-white hover:bg-red-800 transition-colors text-sm"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
