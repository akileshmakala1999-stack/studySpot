"use client";

import React from "react";
import { Building2, CheckCircle2, Clock, CalendarCheck, TrendingUp } from "lucide-react";
import { HostListingSubmission, DemoBooking } from "@/types";

interface DashboardStatsProps {
  listings: HostListingSubmission[];
  bookings: DemoBooking[];
}

export function DashboardStats({ listings, bookings }: DashboardStatsProps) {
  const totalListings = listings.length;
  const approvedListings = listings.filter((l) => l.status === "approved").length;
  const pendingListings = listings.filter((l) => l.status === "pending_approval").length;
  const totalBookings = bookings.length;

  const STATS_CARDS = [
    {
      id: "stat-total",
      label: "Total Listings",
      value: totalListings,
      subtitle: `${approvedListings} active in catalog`,
      icon: Building2,
      accentColor: "text-white",
      borderColor: "border-white/10",
      glowColor: "bg-white/5",
    },
    {
      id: "stat-approved",
      label: "Approved & Live",
      value: approvedListings,
      subtitle: "Published for reservations",
      icon: CheckCircle2,
      accentColor: "text-[#82A195]",
      borderColor: "border-[#6C8B7F]/30",
      glowColor: "bg-[#6C8B7F]/10",
    },
    {
      id: "stat-pending",
      label: "Pending Approval",
      value: pendingListings,
      subtitle: pendingListings > 0 ? "Under editorial review" : "No pending reviews",
      icon: Clock,
      accentColor: "text-[#C8A07E]",
      borderColor: "border-[#C8A07E]/30",
      glowColor: "bg-[#C8A07E]/10",
    },
    {
      id: "stat-bookings",
      label: "Total Bookings",
      value: totalBookings,
      subtitle: "Verified demo pass records",
      icon: CalendarCheck,
      accentColor: "text-[#C8A07E]",
      borderColor: "border-white/10",
      glowColor: "bg-white/5",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
      {STATS_CARDS.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.id}
            className={`glass-card p-4 sm:p-5 rounded-2xl sm:rounded-3xl border ${stat.borderColor} shadow-xl text-left space-y-3 relative overflow-hidden group hover:border-[#C8A07E]/50 transition-all`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
                {stat.label}
              </span>
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0 ${stat.glowColor} ${stat.accentColor}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white block">
                {stat.value}
              </span>
              <span className="text-[11px] text-[#746F66] block mt-0.5">
                {stat.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
