"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Calendar,
  Clock,
  Users,
  MapPin,
  QrCode,
  XCircle,
  Compass,
  AlertTriangle,
  Building2,
  ExternalLink,
} from "lucide-react";
import { DemoBooking } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentUpcomingReservationsProps {
  bookings: DemoBooking[];
  onViewPass: (booking: DemoBooking) => void;
  onCancelBooking: (bookingId: string) => void;
}

export function StudentUpcomingReservations({
  bookings,
  onViewPass,
  onCancelBooking,
}: StudentUpcomingReservationsProps) {
  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(null);

  const handleConfirmCancel = (id: string) => {
    onCancelBooking(id);
    setCancellingBookingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
              <CalendarCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Upcoming Reservations
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 font-semibold">
              {bookings.length} Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Active digital desk passes and scheduled deep-focus workspace bookings.
          </p>
        </div>

        <Link href="/spaces">
          <MotionButton
            variant="outline"
            size="sm"
            className="rounded-xl text-xs font-semibold px-4 py-2 border-white/10 hover:border-[#C8A07E]/40 text-[#C8A07E] cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 mr-1.5" />
            Reserve Another Desk
          </MotionButton>
        </Link>
      </div>

      {/* Bookings List or Empty State */}
      {bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="glass-card p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-white/20 transition-all shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden"
            >
              {/* Space Photo & Info */}
              <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
                <img
                  src={booking.spaceImageUrl}
                  alt={booking.spaceName}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0 border border-white/15"
                />
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#C8A07E]/15 text-[#C8A07E] border border-[#C8A07E]/30 uppercase tracking-wider">
                      {booking.spaceCategory}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30">
                      ● Pass Confirmed
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white truncate">
                    {booking.spaceName}
                  </h3>

                  <p className="text-xs text-[#B8B3A8] flex items-center gap-1 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-[#6C8B7F] shrink-0" />
                    <span className="truncate">{booking.spaceAddress}</span>
                  </p>

                  <div className="flex items-center gap-2 pt-0.5 text-xs">
                    <span className="text-[11px] text-[#746F66]">Ref Code:</span>
                    <span className="font-mono text-xs font-bold text-[#C8A07E]">
                      {booking.referenceCode}
                    </span>
                  </div>
                </div>
              </div>

              {/* Time, Seats & Price Details */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-white/[0.02] border border-white/5 p-3.5 rounded-2xl lg:min-w-[320px]">
                <div>
                  <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#C8A07E]" /> Scheduled Date
                  </span>
                  <strong className="text-white block mt-0.5 text-xs">{booking.date}</strong>
                </div>

                <div>
                  <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#6C8B7F]" /> Time Slot
                  </span>
                  <strong className="text-white block mt-0.5 text-xs">{booking.slotLabel}</strong>
                  <span className="text-[10px] text-[#B8B3A8] block">{booking.timeRange}</span>
                </div>

                <div>
                  <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#C8A07E]" /> Desks / Price
                  </span>
                  <strong className="text-white block mt-0.5 text-xs">
                    {booking.seats} seat{booking.seats === 1 ? "" : "s"}
                  </strong>
                  <span className="text-[10px] text-[#C8A07E] font-semibold block">
                    {booking.totalPrice === 0 ? "Free" : `₹${booking.totalPrice}`}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex sm:flex-row lg:flex-col items-center justify-end gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/10">
                <MotionButton
                  variant="bronze"
                  size="sm"
                  onClick={() => onViewPass(booking)}
                  className="w-full sm:w-auto rounded-xl text-xs font-semibold px-4 py-2 cursor-pointer shadow-lg flex items-center justify-center gap-1.5"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>View Digital Pass</span>
                </MotionButton>

                {cancellingBookingId === booking.id ? (
                  <div className="flex items-center gap-1.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => handleConfirmCancel(booking.id)}
                      className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Confirm Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => setCancellingBookingId(null)}
                      className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[#B8B3A8] text-xs transition-colors"
                    >
                      Keep
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCancellingBookingId(booking.id)}
                    className="w-full sm:w-auto px-3 py-2 rounded-xl text-xs text-[#746F66] hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Cancel Pass</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/10 text-center space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <CalendarCheck className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-white">No Upcoming Reservations</h3>
          <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
            You don&apos;t have any active study passes right now. Explore verified libraries and quiet cafés across Hyderabad to book a workstation.
          </p>
          <div className="pt-2">
            <Link href="/spaces">
              <MotionButton
                variant="bronze"
                size="default"
                className="rounded-xl text-xs font-semibold px-5 py-2.5 shadow-lg cursor-pointer"
              >
                <Compass className="w-4 h-4 mr-1.5" />
                Find a Study Desk
              </MotionButton>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
