"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Heart,
  Compass,
  Sparkles,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { DemoUser, DemoBooking } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentOverviewProps {
  currentUser: DemoUser;
  upcomingCount: number;
  completedCount: number;
  savedCount: number;
  totalStudyHours: number;
}

export function StudentOverview({
  currentUser,
  upcomingCount,
  completedCount,
  savedCount,
  totalStudyHours,
}: StudentOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#111614] via-[#111614] to-[#1A211D] border border-white/10 shadow-2xl overflow-hidden">
        {/* Ambient subtle decorative glows */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C8A07E]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-[#6C8B7F]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* User Info */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative shrink-0">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#C8A07E] shadow-xl"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-[#6C8B7F] text-[#0B0F0E] flex items-center justify-center border-2 border-[#0B0F0E]">
                <GraduationCap className="w-3.5 h-3.5 text-white" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30 text-[10px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Student & Academic Researcher Pass</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Welcome back, {currentUser.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#B8B3A8]">
                {currentUser.institutionOrCompany || "IIIT Hyderabad • Computer Science"} •{" "}
                <span className="text-[#C8A07E]">Active Focus Pass</span>
              </p>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="shrink-0">
            <Link href="/spaces">
              <MotionButton
                variant="bronze"
                size="default"
                className="w-full sm:w-auto rounded-xl text-xs font-semibold px-5 py-3 shadow-xl cursor-pointer flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Study Spaces</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MotionButton>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Primary Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {/* Card 1: Upcoming Reservations */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#C8A07E]/40 transition-all space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-[11px] text-[#746F66] uppercase tracking-wider font-semibold">
              Upcoming Passes
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {upcomingCount}
            </span>
            <span className="text-xs text-[#B8B3A8]">active pass{upcomingCount === 1 ? "" : "es"}</span>
          </div>
          <span className="text-[11px] text-[#6C8B7F] block">
            Confirmed & ready for check-in
          </span>
        </div>

        {/* Card 2: Completed Sessions */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#6C8B7F]/40 transition-all space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-[11px] text-[#746F66] uppercase tracking-wider font-semibold">
              Completed Sessions
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#6C8B7F]/15 text-[#6C8B7F] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {completedCount}
            </span>
            <span className="text-xs text-[#B8B3A8]">session{completedCount === 1 ? "" : "s"}</span>
          </div>
          <span className="text-[11px] text-[#B8B3A8] block">
            Verified study check-ins
          </span>
        </div>

        {/* Card 3: Total Study Hours */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#C8A07E]/40 transition-all space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-[11px] text-[#746F66] uppercase tracking-wider font-semibold">
              Total Study Hours
            </span>
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-bold text-[#C8A07E] tracking-tight">
              {totalStudyHours}
            </span>
            <span className="text-xs text-[#B8B3A8]">focus hrs</span>
          </div>
          <span className="text-[11px] text-[#B8B3A8] block">
            Calculated from confirmed desk passes
          </span>
        </div>

        {/* Card 4: Saved Spaces */}
        <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#C8A07E]/40 transition-all space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-[11px] text-[#746F66] uppercase tracking-wider font-semibold">
              Saved Sanctuaries
            </span>
            <div className="w-8 h-8 rounded-xl bg-red-500/15 text-[#C8A07E] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-[#C8A07E] text-[#C8A07E]" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {savedCount}
            </span>
            <span className="text-xs text-[#B8B3A8]">saved</span>
          </div>
          <span className="text-[11px] text-[#6C8B7F] block">
            Synchronized with Saved Drawer
          </span>
        </div>
      </div>
    </div>
  );
}
