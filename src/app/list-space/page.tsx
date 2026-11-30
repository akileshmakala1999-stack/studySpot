"use client";

import React, { Suspense } from "react";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { HostAccessGuard } from "@/components/host/host-access-guard";
import { ListingWizard } from "@/components/host/listing-wizard";
import { useApp } from "@/context/app-context";

function ListSpaceContent() {
  const { currentUser } = useApp();
  const isHost = currentUser?.role === "host";

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] font-sans antialiased overflow-x-hidden selection:bg-[#C8A07E]/30 selection:text-white flex flex-col justify-between">
      {/* Floating Smart Auto-Hide Navbar */}
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        {isHost ? <ListingWizard /> : <HostAccessGuard />}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ListSpacePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-[#C8A07E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#B8B3A8]">Loading Host Portal...</p>
          </div>
        </div>
      }
    >
      <ListSpaceContent />
    </Suspense>
  );
}
