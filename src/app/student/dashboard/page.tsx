"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { StudentAccessGuard } from "@/components/student/student-access-guard";
import { useApp } from "@/context/app-context";

// Load client-only localStorage dashboard with ssr: false to prevent hydration divergence
const StudentDashboardView = dynamic(
  () =>
    import("@/components/student/dashboard/student-dashboard-view").then(
      (mod) => mod.StudentDashboardView
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#C8A07E] text-xs sm:text-sm">
          <div className="w-5 h-5 border-2 border-[#C8A07E]/30 border-t-[#C8A07E] rounded-full animate-spin" />
          <span>Synchronizing Student Focus Pass...</span>
        </div>
      </div>
    ),
  }
);

function StudentDashboardContent() {
  const { currentUser, isHydrated } = useApp();
  const isStudent = currentUser?.role === "student";

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] font-sans antialiased selection:bg-[#C8A07E]/30 selection:text-white flex flex-col justify-between">
      {/* Smart Auto-Hide Floating Navbar */}
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isHydrated ? (
            <div className="min-h-[50vh] flex items-center justify-center">
              <div className="flex items-center gap-3 text-[#C8A07E] text-xs sm:text-sm">
                <div className="w-5 h-5 border-2 border-[#C8A07E]/30 border-t-[#C8A07E] rounded-full animate-spin" />
                <span>Synchronizing Student Focus Pass...</span>
              </div>
            </div>
          ) : isStudent ? (
            <StudentDashboardView />
          ) : (
            <StudentAccessGuard
              title="Student & Researcher Dashboard"
              subtitle="The StudySpot Student Dashboard is exclusively tailored for verified students and academic researchers. Switch to the demo student persona Alex Rivera to manage reservations, view study passes, and track your focus hours."
            />
          )}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default function StudentDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-[#C8A07E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#B8B3A8]">Loading Student Dashboard...</p>
          </div>
        </div>
      }
    >
      <StudentDashboardContent />
    </Suspense>
  );
}
