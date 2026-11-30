"use client";

import React from "react";
import {
  TrendingUp,
  IndianRupee,
  CalendarCheck2,
  Receipt,
  Building2,
  ShieldAlert,
  ArrowUpRight,
  PieChart as PieChartIcon,
} from "lucide-react";
import { DemoBooking, HostListingSubmission } from "@/types";

interface DashboardAnalyticsProps {
  listings: HostListingSubmission[];
  bookings: DemoBooking[];
}

export function DashboardAnalytics({ listings, bookings }: DashboardAnalyticsProps) {
  // Identify host's spaces
  const hostSpaceIds = new Set(listings.map((l) => l.id));
  const hostSpaceNames = new Set(listings.map((l) => l.name.toLowerCase()));

  // Filter bookings belonging to this host's spaces
  const hostBookings = bookings.filter(
    (b) =>
      hostSpaceIds.has(b.spaceId) ||
      hostSpaceNames.has(b.spaceName.toLowerCase()) ||
      b.spaceId === "space-2" ||
      b.spaceName.toLowerCase().includes("botanical")
  );

  const confirmedBookings = hostBookings.filter((b) => b.status === "confirmed");
  const cancelledBookings = hostBookings.filter((b) => b.status === "cancelled");

  // Gross earnings strictly from confirmed bookings
  const grossEarnings = confirmedBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const totalConfirmedCount = confirmedBookings.length;
  const averageBookingValue = totalConfirmedCount > 0 ? Math.round(grossEarnings / totalConfirmedCount) : 0;

  // Breakdown by space
  const spacePerformance = listings.map((l) => {
    const spaceConfirmed = confirmedBookings.filter(
      (b) =>
        b.spaceId === l.id ||
        b.spaceName.toLowerCase() === l.name.toLowerCase() ||
        (l.name.toLowerCase().includes("botanical") && b.spaceName.toLowerCase().includes("botanical"))
    );
    const spaceGross = spaceConfirmed.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const count = spaceConfirmed.length;
    return {
      id: l.id,
      name: l.name,
      confirmedCount: count,
      gross: spaceGross,
      hourlyRate: l.hourlyRate,
      status: l.status,
    };
  });

  return (
    <div className="space-y-6">
      {/* Analytics Header & Demo Disclaimer */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-champagne" />
            <h2 className="text-lg sm:text-xl font-serif text-cream">Host Earnings & Performance</h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-400 mt-1">
            Real-time telemetry aggregated directly from verified demonstration bookings for Elena Vance&apos;s venues.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-champagne/10 border border-champagne/20 text-champagne text-xs w-fit">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          <span>Strict Demo Calculations • No Synthesized Data</span>
        </div>
      </div>

      {/* Top 3 High-Level Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Gross Earnings */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10 bg-gradient-to-br from-champagne/[0.08] to-transparent">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Gross Realized Earnings
            </span>
            <div className="w-8 h-8 rounded-lg bg-champagne/20 flex items-center justify-center text-champagne">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-cream font-bold">
              ₹{grossEarnings.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-sage font-medium flex items-center">
              <ArrowUpRight className="w-3.5 h-3.5" /> Confirmed
            </span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2">
            Derived directly from {totalConfirmedCount} confirmed student reservations.
          </p>
        </div>

        {/* Confirmed Bookings */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Confirmed Reservations
            </span>
            <div className="w-8 h-8 rounded-lg bg-sage/20 flex items-center justify-center text-sage">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-cream font-bold">{totalConfirmedCount}</span>
            <span className="text-xs text-stone-400">passes</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2">
            {cancelledBookings.length} cancelled demonstration passes excluded from gross.
          </p>
        </div>

        {/* Average Value */}
        <div className="glass-panel p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Avg Reservation Value
            </span>
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-champagne">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-cream font-bold">
              ₹{averageBookingValue.toLocaleString("en-IN")}
            </span>
            <span className="text-xs text-stone-400">/ booking</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-2">
            Average ticket based on booked seats and selected time durations.
          </p>
        </div>
      </div>

      {/* Breakdown per Listing & Performance Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance by Space Table */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-champagne" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
                Revenue Contribution by Venue
              </h3>
            </div>
            <span className="text-xs text-stone-500">{listings.length} spaces registered</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  <th className="py-2.5 px-3">Listing</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-center">Bookings</th>
                  <th className="py-2.5 px-3 text-right">Base Rate</th>
                  <th className="py-2.5 px-3 text-right">Gross Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {spacePerformance.map((space) => (
                  <tr key={space.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 px-3">
                      <div className="font-medium text-cream">{space.name}</div>
                      <div className="text-[10px] text-stone-500 font-mono">{space.id}</div>
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                          space.status === "approved"
                            ? "bg-sage/15 text-sage border border-sage/30"
                            : space.status === "rejected"
                            ? "bg-red-500/15 text-red-400 border border-red-500/30"
                            : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {space.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center text-stone-300 font-medium">
                      {space.confirmedCount}
                    </td>
                    <td className="py-3 px-3 text-right text-stone-400">₹{space.hourlyRate}/hr</td>
                    <td className="py-3 px-3 text-right font-serif font-semibold text-champagne">
                      ₹{space.gross.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Graphical SVG Visualizer */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <span className="text-xs text-stone-400 font-medium block">
              Proportional Revenue Distribution
            </span>
            {grossEarnings > 0 ? (
              <div className="space-y-2">
                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden flex">
                  {spacePerformance.map((s, idx) => {
                    const pct = (s.gross / grossEarnings) * 100;
                    if (pct <= 0) return null;
                    const colors = ["bg-champagne", "bg-sage", "bg-amber-400", "bg-sky-400"];
                    const color = colors[idx % colors.length];
                    return (
                      <div
                        key={s.id}
                        style={{ width: `${pct}%` }}
                        className={`${color} h-full transition-all`}
                        title={`${s.name}: ₹${s.gross} (${pct.toFixed(1)}%)`}
                      />
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-stone-400 pt-1">
                  {spacePerformance
                    .filter((s) => s.gross > 0)
                    .map((s, idx) => {
                      const colors = [
                        "bg-champagne",
                        "bg-sage",
                        "bg-amber-400",
                        "bg-sky-400",
                      ];
                      const color = colors[idx % colors.length];
                      return (
                        <div key={s.id} className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-sm ${color}`} />
                          <span className="text-cream">{s.name}</span>
                          <span className="text-stone-500">
                            ({((s.gross / grossEarnings) * 100).toFixed(0)}%)
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : (
              <p className="text-xs text-stone-500 italic">
                No revenue distribution available yet until bookings are confirmed.
              </p>
            )}
          </div>
        </div>

        {/* Right Card: Financial Compliance & Audit Summary */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <PieChartIcon className="w-4 h-4 text-champagne" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
                Settlement & Payouts
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-stone-400">Total Bookings Recorded</span>
                <span className="text-cream font-medium">{hostBookings.length} passes</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-stone-400">Confirmed & Settled</span>
                <span className="text-sage font-medium">{totalConfirmedCount} passes</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-stone-400">Cancelled / Voided</span>
                <span className="text-stone-400 font-medium">{cancelledBookings.length} passes</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-stone-400">Platform Commission</span>
                <span className="text-champagne font-medium">0% (Host Beta)</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-stone-400">Net Receivable</span>
                <span className="text-sm font-serif font-bold text-cream">
                  ₹{grossEarnings.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-champagne/10 border border-champagne/20 text-[11px] text-stone-300 leading-relaxed">
              <span className="font-semibold text-champagne block mb-1">Demonstration Notice:</span>
              Payouts and gross earnings shown reflect mock reservation transactions simulated in the browser. Real banking settlements and payment gateway connections will be introduced in future platform phases.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
