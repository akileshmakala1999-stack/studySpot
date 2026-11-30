"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  History,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  Filter,
  Compass,
} from "lucide-react";
import { DemoBooking } from "@/types";

interface StudentBookingHistoryProps {
  cancelledBookings: DemoBooking[];
}

// Sample completed historical bookings for realistic demonstration
const COMPLETED_SAMPLE_HISTORY: DemoBooking[] = [
  {
    id: "booking-past-1",
    referenceCode: "ST-2026-7210",
    spaceId: "space-1",
    spaceName: "State Central Library",
    spaceCategory: "Library",
    spaceImageUrl:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
    spaceAddress: "Afzal Gunj, High Court Road, Old City",
    date: "Nov 24, 2026",
    slotId: "slot-afternoon",
    slotLabel: "Afternoon Deep Work",
    timeRange: "01:30 PM – 05:30 PM",
    seats: 1,
    hourlyRate: 0,
    totalPrice: 0,
    status: "confirmed", // treated as completed in history
    createdAt: "2026-11-24T08:00:00.000Z",
    userName: "Alex Rivera",
    userEmail: "alex.rivera@university.edu",
  },
  {
    id: "booking-past-2",
    referenceCode: "ST-2026-6104",
    spaceId: "space-3",
    spaceName: "The Roast & Read Co.",
    spaceCategory: "Café",
    spaceImageUrl:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
    spaceAddress: "Plot 42, Jubilee Hills Checkpost",
    date: "Nov 19, 2026",
    slotId: "slot-morning",
    slotLabel: "Morning Focus",
    timeRange: "08:30 AM – 12:30 PM",
    seats: 1,
    hourlyRate: 120,
    totalPrice: 480,
    status: "confirmed", // treated as completed in history
    createdAt: "2026-11-19T07:30:00.000Z",
    userName: "Alex Rivera",
    userEmail: "alex.rivera@university.edu",
  },
];

type HistoryFilter = "all" | "completed" | "cancelled";

export function StudentBookingHistory({ cancelledBookings }: StudentBookingHistoryProps) {
  const [filter, setFilter] = useState<HistoryFilter>("all");

  // Format completed items
  const completedItems = COMPLETED_SAMPLE_HISTORY;

  // Combine items
  const allHistoryItems = [
    ...cancelledBookings.map((b) => ({ ...b, historyType: "cancelled" as const })),
    ...completedItems.map((b) => ({ ...b, historyType: "completed" as const })),
  ];

  const filteredItems = allHistoryItems.filter((item) => {
    if (filter === "completed") return item.historyType === "completed";
    if (filter === "cancelled") return item.historyType === "cancelled";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
              <History className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Booking History
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#B8B3A8] font-semibold">
              {allHistoryItems.length} Total
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Archived, completed study sessions, and cancelled pass records.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10 text-xs">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === "all"
                ? "bg-[#C8A07E] text-[#0B0F0E] font-bold"
                : "text-[#B8B3A8] hover:text-white"
            }`}
          >
            All ({allHistoryItems.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("completed")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === "completed"
                ? "bg-[#C8A07E] text-[#0B0F0E] font-bold"
                : "text-[#B8B3A8] hover:text-white"
            }`}
          >
            Completed ({completedItems.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("cancelled")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
              filter === "cancelled"
                ? "bg-[#C8A07E] text-[#0B0F0E] font-bold"
                : "text-[#B8B3A8] hover:text-white"
            }`}
          >
            Cancelled ({cancelledBookings.length})
          </button>
        </div>
      </div>

      {/* History Table or List */}
      {filteredItems.length > 0 ? (
        <div className="glass-card rounded-3xl border border-white/10 overflow-hidden shadow-xl">
          <div className="divide-y divide-white/5">
            {filteredItems.map((item) => {
              const isCancelled = item.historyType === "cancelled";

              return (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  {/* Space & Reference Info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={item.spaceImageUrl}
                      alt={item.spaceName}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/10"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-[#C8A07E]">
                          {item.referenceCode}
                        </span>
                        <span className="text-[10px] text-[#746F66]">
                          • {item.spaceCategory}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-white">
                        {item.spaceName}
                      </h4>
                      <p className="text-xs text-[#B8B3A8] truncate max-w-xs sm:max-w-md">
                        {item.spaceAddress}
                      </p>
                    </div>
                  </div>

                  {/* Details & Status */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 text-xs shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="text-[#B8B3A8] block">{item.date}</span>
                      <span className="text-[11px] text-[#746F66] block">{item.slotLabel}</span>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-white font-semibold block">
                        {item.totalPrice === 0 ? "Free" : `₹${item.totalPrice}`}
                      </span>
                      <span className="text-[10px] text-[#746F66] block">
                        {item.seats} desk{item.seats === 1 ? "" : "s"}
                      </span>
                    </div>

                    <div>
                      {isCancelled ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-500/30">
                          <XCircle className="w-3 h-3" />
                          Cancelled
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30">
                          <CheckCircle2 className="w-3 h-3 text-[#6C8B7F]" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card p-8 rounded-3xl border border-white/10 text-center space-y-3 max-w-md mx-auto">
          <History className="w-8 h-8 text-[#746F66] mx-auto" />
          <h4 className="text-sm font-bold text-white">No Matching History Records</h4>
          <p className="text-xs text-[#B8B3A8]">
            {filter === "cancelled"
              ? "You have not cancelled any bookings yet."
              : "No historical study sessions found for this filter."}
          </p>
        </div>
      )}
    </div>
  );
}
