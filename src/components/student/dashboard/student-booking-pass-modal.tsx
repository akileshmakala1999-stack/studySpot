"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  QrCode,
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Building2,
  Printer,
  Sparkles,
} from "lucide-react";
import { DemoBooking } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentBookingPassModalProps {
  booking: DemoBooking | null;
  onClose: () => void;
}

export function StudentBookingPassModal({
  booking,
  onClose,
}: StudentBookingPassModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!booking) return null;

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pass-modal-title"
          className="relative w-full max-w-lg bg-[#0E1312] border border-[#C8A07E]/30 rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.85)] space-y-6 overflow-hidden my-auto"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#C8A07E]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#6C8B7F]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 text-[10px] font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3 text-[#6C8B7F]" />
                <span>Verified Academic Desk Pass</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Digital Check-in Pass
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#B8B3A8] hover:text-white transition-colors cursor-pointer"
              aria-label="Close pass dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Pass Card Container */}
          <div className="glass-card p-5 sm:p-6 rounded-2xl border border-white/15 space-y-5 relative">
            {/* Top Space Name & Reference */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-[#746F66] uppercase tracking-wider block font-medium">
                  Study Sanctuary
                </span>
                <h3 className="text-lg font-bold text-white">{booking.spaceName}</h3>
                <p className="text-xs text-[#B8B3A8] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6C8B7F] shrink-0" />
                  <span className="truncate max-w-[240px] sm:max-w-xs">{booking.spaceAddress}</span>
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[10px] text-[#746F66] uppercase tracking-wider block font-medium">
                  Reference Code
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-[#C8A07E]">
                  {booking.referenceCode}
                </span>
              </div>
            </div>

            {/* Grid of Details */}
            <div className="grid grid-cols-2 gap-3.5 text-xs">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-[#C8A07E]" /> Reservation Day
                </span>
                <strong className="text-white block mt-0.5 text-xs sm:text-sm">{booking.date}</strong>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#6C8B7F]" /> Time Slot
                </span>
                <strong className="text-white block mt-0.5 text-xs sm:text-sm">{booking.slotLabel}</strong>
                <span className="text-[10px] text-[#B8B3A8] block">{booking.timeRange}</span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
                  <Users className="w-3 h-3 text-[#C8A07E]" /> Seats Booked
                </span>
                <strong className="text-white block mt-0.5 text-xs sm:text-sm">
                  {booking.seats} {booking.seats === 1 ? "Desk" : "Desks"}
                </strong>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-[#746F66] uppercase block">Pass Fee</span>
                <strong className="text-[#C8A07E] block mt-0.5 text-xs sm:text-sm">
                  {booking.totalPrice === 0 ? "Free Admission" : `₹${booking.totalPrice}`}
                </strong>
              </div>
            </div>

            {/* Simulated QR Code Area */}
            <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center shrink-0 shadow-lg">
                {/* Clean SVG QR mockup representation */}
                <svg viewBox="0 0 29 29" className="w-full h-full text-black fill-current">
                  <path d="M0 0h7v7H0zM2 2v3h3V2zM22 0h7v7h-7zM24 2v3h3V2zM0 22h7v7H0zM2 24v3h3v-3zM9 1h2v2H9zM13 1h2v2h-2zM9 5h2v2H9zM13 5h2v2h-2zM1 9h2v2H1zM5 9h2v2H5zM1 13h2v2H1zM5 13h2v2H5zM10 10h9v2h-9zM10 14h5v2h-5zM17 14h2v2h-2zM10 17h2v4h-2zM14 17h5v2h-5zM14 20h2v4h-2zM18 20h3v4h-3zM22 10h2v2h-2zM26 10h2v2h-2zM22 13h3v3h-3zM26 14h2v5h-2zM22 18h2v2h-2zM22 22h2v2h-2zM26 22h2v4h-2zM9 24h2v2H9z" />
                </svg>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-semibold text-white block">
                  Scan at Venue Reception Desk
                </span>
                <p className="text-[11px] text-[#B8B3A8] leading-relaxed">
                  Present this verified pass upon arrival for immediate access to Wi-Fi credentials and your reserved workstation.
                </p>
                <div className="pt-1 flex items-center gap-1.5 text-[10px] text-[#6C8B7F]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Pass status: Confirmed & Active</span>
                </div>
              </div>
            </div>

            {/* Holder details */}
            <div className="flex items-center justify-between text-[11px] text-[#746F66] pt-1 border-t border-white/5">
              <span>Pass Holder: <strong className="text-white">{booking.userName}</strong></span>
              <span>Account: {booking.userEmail}</span>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-1">
            <MotionButton
              variant="bronze"
              size="default"
              onClick={onClose}
              className="rounded-xl text-xs font-semibold px-5 py-2.5 cursor-pointer shadow-lg"
            >
              Done
            </MotionButton>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
