"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { HostAccessGuard } from "@/components/host/host-access-guard";
import { useApp } from "@/context/app-context";

// Load client-only localStorage dashboard with ssr: false to prevent hydration divergence
const HostDashboardView = dynamic(
  () =>
    import("@/components/host/dashboard/host-dashboard-view").then(
      (mod) => mod.HostDashboardView
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#C8A07E] text-xs sm:text-sm">
          <div className="w-5 h-5 border-2 border-[#C8A07E]/30 border-t-[#C8A07E] rounded-full animate-spin" />
          <span>Synchronizing Host Workspace...</span>
        </div>
      </div>
    ),
  }
);

function HostDashboardContent() {
  const { currentUser, isHydrated } = useApp();
  const isHost = currentUser?.role === "host";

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
                <span>Synchronizing Host Workspace...</span>
              </div>
            </div>
          ) : isHost ? (
            <HostDashboardView />
          ) : (
            <HostAccessGuard
              title="Space Host Dashboard"
              subtitle="The StudySpot Host Dashboard is exclusively available to verified space partners. Switch to the demo host persona Elena Vance to manage listings, view reservations, and track earnings."
            />
          )}
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}

export default function HostDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-[#C8A07E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#B8B3A8]">Loading Host Dashboard...</p>
          </div>
        </div>
      }
    >
      <HostDashboardContent />
    </Suspense>
  );
}
