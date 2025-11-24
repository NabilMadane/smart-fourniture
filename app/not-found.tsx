// app/not-found.js
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-5xl font-bold">404</h1>
            <p className="mt-4 text-xl text-gray-700 dark:text-gray-300">
                Oops! Page not found.
            </p>
            <Link
                href="/"
                className="mt-6 text-blue-600 underline hover:text-blue-800"
            >
                Go back home
            </Link>
        </div>
    );
}
