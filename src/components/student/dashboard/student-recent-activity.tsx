"use client";

import React from "react";
import {
  Activity,
  CalendarCheck,
  XCircle,
  Heart,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { StudentActivityEvent } from "@/types";

interface StudentRecentActivityProps {
  activities: StudentActivityEvent[];
}

export function StudentRecentActivity({ activities }: StudentRecentActivityProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Recent Activity
          </h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#B8B3A8] font-semibold">
            {activities.length} Event{activities.length === 1 ? "" : "s"}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#B8B3A8]">
          Audit trail of reservation events, pass status updates, and bookmarked sanctuaries.
        </p>
      </div>

      {/* Activity Timeline */}
      {activities.length > 0 ? (
        <div className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl space-y-5">
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
            {activities.map((item) => {
              const isBooking = item.type === "booking_created";
              const isCancel = item.type === "booking_cancelled";
              const isFavorite = item.type === "space_saved" || item.type === "space_removed";

              return (
                <div key={item.id} className="relative flex items-start gap-4 group">
                  {/* Timeline Node Icon */}
                  <div
                    className={`absolute -left-[30px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#0B0F0E] ${
                      isBooking
                        ? "bg-[#6C8B7F] text-white"
                        : isCancel
                        ? "bg-red-500 text-white"
                        : "bg-[#C8A07E] text-[#0B0F0E]"
                    }`}
                  >
                    {isBooking && <CalendarCheck className="w-3 h-3" />}
                    {isCancel && <XCircle className="w-3 h-3" />}
                    {isFavorite && <Heart className="w-3 h-3" />}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#C8A07E] transition-colors">
                        {item.title}
                      </h4>
                      <span className="text-[11px] text-[#746F66] flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#746F66]" />
                        {item.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-[#B8B3A8] leading-relaxed">
                      {item.description}
                    </p>

                    {item.badgeLabel && (
                      <span className="inline-block text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[#C8A07E] font-medium">
                        {item.badgeLabel}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card p-8 rounded-3xl border border-white/10 text-center space-y-3 max-w-md mx-auto">
          <Activity className="w-8 h-8 text-[#746F66] mx-auto" />
          <h4 className="text-sm font-bold text-white">No Recent Activity</h4>
          <p className="text-xs text-[#B8B3A8]">
            Activity events will appear here as you reserve desks, save spaces, and manage your focus sessions.
          </p>
        </div>
      )}
    </div>
  );
}
