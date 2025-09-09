import { Link } from "@remix-run/react";

export default function IndexPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
        {/* Home Button */}
      <div className="mt-6">
        <button className="flex items-center justify-center w-12 h-12 rounded-md shadow-md bg-stone-200 border border-stone-300 text-stone-800 hover:bg-stone-100 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 9.75L12 3l9 6.75M4.5 10.5V21h15V10.5M9 21V15h6v6"
            />
          </svg>
        </button>
      </div>
      <h1 className="text-2xl font-semibold">Welcome to the Home Page</h1>

      {/* Prefetching link for Docs */}
      <Link  prefetch="intent" to="/docs" className="mt-4 text-blue-600 hover:underline">
        Go to Docs page
      </Link>

    </div>
  );
}
