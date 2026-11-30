"use client";

import React from "react";
import {
  Activity,
  PlusCircle,
  CheckCircle2,
  XCircle,
  CalendarCheck2,
  CalendarX2,
  Clock,
  Sparkles,
} from "lucide-react";
import { DemoBooking, HostListingSubmission } from "@/types";
import { getDerivedActivityEvents } from "@/lib/host-data";

interface DashboardRecentActivityProps {
  listings: HostListingSubmission[];
  bookings: DemoBooking[];
}

export function DashboardRecentActivity({
  listings,
  bookings,
}: DashboardRecentActivityProps) {
  const events = getDerivedActivityEvents(listings, bookings);

  const getEventIcon = (type: string) => {
    switch (type) {
      case "listing_approved":
        return <CheckCircle2 className="w-4 h-4 text-sage" />;
      case "listing_rejected":
        return <XCircle className="w-4 h-4 text-red-400" />;
      case "listing_submitted":
        return <PlusCircle className="w-4 h-4 text-champagne" />;
      case "booking_received":
        return <CalendarCheck2 className="w-4 h-4 text-champagne" />;
      case "booking_cancelled":
        return <CalendarX2 className="w-4 h-4 text-stone-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-champagne" />;
    }
  };

  const getEventBadge = (type: string) => {
    switch (type) {
      case "listing_approved":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sage/15 text-sage border border-sage/30">
            Approved
          </span>
        );
      case "listing_rejected":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-500/15 text-red-400 border border-red-500/30">
            Rejected
          </span>
        );
      case "listing_submitted":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-champagne/15 text-champagne border border-champagne/30">
            Listing
          </span>
        );
      case "booking_received":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sage/15 text-sage border border-sage/30">
            Confirmed Pass
          </span>
        );
      case "booking_cancelled":
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/10 text-stone-400 border border-white/10">
            Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  const formatTimestamp = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-champagne" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
            Recent Host Activity
          </h3>
        </div>
        <span className="text-xs text-stone-500">
          {events.length} chronological {events.length === 1 ? "event" : "events"}
        </span>
      </div>

      {events.length === 0 ? (
        <div className="py-8 text-center text-xs text-stone-500">
          No activity recorded yet. Submit a listing or receive a booking pass to see timeline events.
        </div>
      ) : (
        <div className="relative pl-6 space-y-5 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
          {events.map((ev) => (
            <div key={ev.id} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-[#111614] border border-white/20 flex items-center justify-center text-xs group-hover:border-champagne/60 transition-colors">
                {getEventIcon(ev.type)}
              </div>

              {/* Event Content */}
              <div className="bg-white/[0.02] border border-white/5 hover:border-white/10 p-3.5 rounded-xl transition-all space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-cream">{ev.title}</span>
                    {getEventBadge(ev.type)}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-stone-500">
                    <Clock className="w-3 h-3" />
                    <span suppressHydrationWarning>{formatTimestamp(ev.timestamp)}</span>
                  </div>
                </div>

                <p className="text-xs text-stone-400 leading-relaxed">{ev.description}</p>

                {ev.referenceId && (
                  <div className="pt-1 text-[10px] font-mono text-champagne/80">
                    Ref: {ev.referenceId}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
