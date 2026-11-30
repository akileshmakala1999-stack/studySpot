"use client";

import React, { useState } from "react";
import {
  CalendarCheck,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  User,
  Clock,
  MapPin,
  Calendar,
  AlertCircle
} from "lucide-react";
import { DemoBooking } from "@/types";

interface DashboardBookingsProps {
  bookings: DemoBooking[];
  onCancelBooking?: (bookingId: string) => void;
}

export function DashboardBookings({ bookings }: DashboardBookingsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.referenceCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.spaceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.userEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === "All" || b.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Desk Reservations ({bookings.length})
          </h2>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Real-time reservations placed by students and remote professionals for your venues.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-3.5 rounded-2xl glass-card border border-white/10">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by reservation code, guest name, or venue..."
            className="glass-input w-full h-10 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E]"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="glass-input w-full h-10 py-0 leading-[40px] rounded-xl px-3 text-xs text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
          >
            <option value="All" className="bg-[#111614] text-white">All Reservation Statuses</option>
            <option value="confirmed" className="bg-[#111614] text-white">Confirmed Passes</option>
            <option value="cancelled" className="bg-[#111614] text-white">Cancelled / Released</option>
          </select>
        </div>
      </div>

      {/* Bookings Table / Cards */}
      {filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden md:block rounded-3xl glass-card border border-white/10 overflow-hidden shadow-xl">
            <table className="w-full text-left text-xs text-[#B8B3A8]">
              <thead className="bg-white/[0.03] text-[11px] font-semibold uppercase tracking-wider text-[#746F66] border-b border-white/10">
                <tr>
                  <th className="py-3.5 px-4">Pass Reference</th>
                  <th className="py-3.5 px-4">Space Venue</th>
                  <th className="py-3.5 px-4">Guest Explorer</th>
                  <th className="py-3.5 px-4">Date & Time Slot</th>
                  <th className="py-3.5 px-4">Seats Reserved</th>
                  <th className="py-3.5 px-4">Fee (Demo)</th>
                  <th className="py-3.5 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#C8A07E]">
                      {b.referenceCode}
                    </td>
                    <td className="py-3.5 px-4 text-white font-medium">
                      {b.spaceName}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-white block font-semibold">{b.userName}</span>
                      <span className="text-[11px] text-[#746F66]">{b.userEmail}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-white block">{b.date}</span>
                      <span className="text-[11px] text-[#746F66]">{b.timeRange}</span>
                    </td>
                    <td className="py-3.5 px-4 text-white font-semibold">
                      {b.seats} Desk{b.seats > 1 ? "s" : ""}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#C8A07E]">
                      {b.totalPrice === 0 ? "Free" : `₹${b.totalPrice}`}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {b.status === "confirmed" ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/40 text-[11px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> Confirmed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-[11px] font-semibold">
                          <XCircle className="w-3 h-3" /> Cancelled
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {filteredBookings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl glass-card border border-white/10 shadow-lg space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-mono font-bold text-xs text-[#C8A07E]">{b.referenceCode}</span>
                  {b.status === "confirmed" ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#82A195] font-semibold">
                      ● Active Pass
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-red-400 font-semibold">
                      ● Cancelled
                    </span>
                  )}
                </div>

                <div className="text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold">{b.spaceName}</span>
                    <span className="font-bold text-[#C8A07E]">₹{b.totalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#B8B3A8]">
                    <span>Guest: {b.userName}</span>
                    <span>{b.seats} Desk(s)</span>
                  </div>
                  <div className="text-[11px] text-[#746F66]">
                    {b.date} • {b.timeRange}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="p-10 sm:p-14 rounded-3xl glass-card border border-white/10 text-center space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Reservations Found</h3>
          <p className="text-xs text-[#B8B3A8]">
            {searchQuery || selectedStatus !== "All"
              ? "No reservations match your search or status filter. Try clearing filters."
              : "Desk reservations created through the interactive booking modal appear here in real time with customer names, time slots, and generated pass codes."}
          </p>
        </div>
      )}
    </div>
  );
}
