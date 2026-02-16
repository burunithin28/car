"use client";

import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/components/custom/navbar";
import { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();

  const isMental = pathname.startsWith("/mental-wellness");
  const isSecond = pathname.startsWith("/second-opinion");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">

      {/* Top Navbar */}
      <Navbar />

      {/* Service Switcher */}
      <div className="pt-20 pb-6 bg-white dark:bg-slate-800 border-b">
        <div className="max-w-6xl mx-auto px-4">

          <div className="flex justify-center">
            <div className="flex bg-gray-100 dark:bg-slate-700 rounded-full p-1">

              {/* Mental Wellness */}
              <button
                onClick={() => router.push("/mental-wellness/postbooking")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                  isMental
                    ? "bg-white dark:bg-slate-900 shadow text-blue-600"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                🧠 Mental Wellness
              </button>

              {/* Second Opinion */}
              <button
                onClick={() => router.push("/second-opinion/postbooking")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                  isSecond
                    ? "bg-white dark:bg-slate-900 shadow text-blue-600"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                🩺 Second Opinion
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
