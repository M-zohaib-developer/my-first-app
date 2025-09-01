"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-600 to-indigo-800 text-white font-sans">
      <div className="bg-white text-gray-900 rounded-xl shadow-lg p-10 w-[90%] sm:w-[400px] text-center">
        <h1 className="text-3xl font-bold mb-4 text-blue-700">
          Welcome to MoboCheck 🚀
        </h1>
        <p className="mb-6">
          Please sign in to continue as an Admin, Client Admin, or Enterprise
          Admin.
        </p>

        <Link
          href="/login"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
        >
          Go to Login
        </Link>
      </div>

      <footer className="mt-10 text-sm opacity-80">
        © {new Date().getFullYear()} MoboCheck. All rights reserved.
      </footer>
    </div>
  );
}
