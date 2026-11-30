"use client";

import React from "react";
import Link from "next/link";
import { PlusCircle, Sparkles, Building2, Bell, ShieldCheck, Calendar } from "lucide-react";
import { MotionButton } from "@/components/ui/button";
import { DemoUser } from "@/types";

interface DashboardHeaderProps {
  currentUser: DemoUser;
  pendingCount: number;
}

export function DashboardHeader({ currentUser, pendingCount }: DashboardHeaderProps) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const currentDate = mounted
    ? new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Saturday, November 28, 2026";

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/10">
      {/* Host Greeting & Info */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] text-[11px] font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Host Partner</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-[#746F66]">
            <Calendar className="w-3.5 h-3.5 text-[#6C8B7F]" />
            <span suppressHydrationWarning>{currentDate}</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
          Welcome back, <span className="text-[#C8A07E]">{currentUser.name}</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#B8B3A8]">
          Manage your verified study spaces, review live desk reservations, and inspect verified earnings telemetry.
        </p>
      </div>

      {/* Quick Action Controls */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Notification Bell with Pending count */}
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-[#B8B3A8] flex items-center justify-center">
            <Bell className="w-4 h-4" />
          </div>
          {pendingCount > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C8A07E] text-[#0B0F0E] text-[10px] font-bold flex items-center justify-center"
              title={`${pendingCount} pending submission(s)`}
            >
              {pendingCount}
            </span>
          )}
        </div>

        {/* Primary Action Button: Add New Space */}
        <Link href="/list-space">
          <MotionButton
            variant="bronze"
            size="default"
            className="rounded-xl text-xs font-semibold px-4 py-2.5 shadow-xl cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 mr-1.5" />
            <span>Add New Space</span>
          </MotionButton>
        </Link>
      </div>
    </div>
  );
}
