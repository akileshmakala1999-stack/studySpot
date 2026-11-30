"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Heart,
  CalendarCheck,
  MapPin,
  Trash2,
  ArrowRight,
  Clock,
  Sparkles,
  RotateCcw,
  BookOpen,
  CheckCircle2,
  XCircle,
  ExternalLink
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { SAMPLE_STUDY_SPACES } from "@/lib/sample-data";
import { MotionButton } from "@/components/ui/button";

export function SavedDrawer() {
  const {
    isSavedDrawerOpen,
    setSavedDrawerOpen,
    savedDrawerTab,
    setSavedDrawerTab,
    favorites,
    toggleFavorite,
    bookings,
    cancelBooking,
    setBookingSpace,
  } = useApp();

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSavedDrawerOpen) {
        setSavedDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSavedDrawerOpen, setSavedDrawerOpen]);

  if (!isSavedDrawerOpen) return null;

  const savedSpaces = SAMPLE_STUDY_SPACES.filter((s) => favorites.includes(s.id));
  const activeBookingsCount = bookings.filter((b) => b.status === "confirmed").length;

  return (
    <AnimatePresence>
      <div
        onClick={() => setSavedDrawerOpen(false)}
        className="fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex justify-end"
      >
        <motion.div
          initial={{ x: "100%", opacity: 0.5 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0.5 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="saved-drawer-title"
          className="w-full max-w-md h-full bg-[#0E1312] border-l border-white/15 flex flex-col shadow-2xl relative z-10"
        >
          {/* Drawer Top Header */}
          <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 id="saved-drawer-title" className="text-lg font-bold text-white leading-none">Your Workspace Hub</h3>
                <span className="text-[11px] text-[#B8B3A8]">Saved Spots & Active Passes</span>
              </div>
            </div>

            <button
              onClick={() => setSavedDrawerOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="p-4 border-b border-white/10 bg-black/20 flex gap-2">
            <button
              type="button"
              onClick={() => setSavedDrawerTab("saved")}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                savedDrawerTab === "saved"
                  ? "bg-[#C8A07E] text-[#0B0F0E] shadow-[0_0_15px_rgba(200,160,126,0.3)]"
                  : "bg-white/5 text-[#B8B3A8] hover:text-white hover:bg-white/10"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${savedDrawerTab === "saved" ? "fill-[#0B0F0E]" : ""}`} />
              <span>Saved Spots ({savedSpaces.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSavedDrawerTab("bookings")}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                savedDrawerTab === "bookings"
                  ? "bg-[#C8A07E] text-[#0B0F0E] shadow-[0_0_15px_rgba(200,160,126,0.3)]"
                  : "bg-white/5 text-[#B8B3A8] hover:text-white hover:bg-white/10"
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Reservations ({bookings.length})</span>
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {savedDrawerTab === "saved" ? (
              /* TAB 1: SAVED SPACES */
              savedSpaces.length > 0 ? (
                <div className="space-y-3">
                  {savedSpaces.map((space) => (
                    <div
                      key={space.id}
                      className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-[#C8A07E]/40 transition-all flex flex-col gap-3 group"
                    >
                      <div className="flex gap-3">
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-zinc-900 relative">
                          <img
                            src={space.imageUrl}
                            alt={space.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C8A07E]">
                            {space.category}
                          </span>
                          <h4 className="text-sm font-bold text-white truncate">{space.name}</h4>
                          <p className="text-[11px] text-[#B8B3A8] truncate mt-0.5">
                            {space.neighborhood}, {space.city}
                          </p>
                          <span className="text-xs font-semibold text-[#6C8B7F] block mt-1">
                            {space.indicativePrice}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(space.id)}
                          className="text-[11px] text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>

                        <MotionButton
                          variant="bronze"
                          size="sm"
                          onClick={() => {
                            setSavedDrawerOpen(false);
                            setBookingSpace(space);
                          }}
                          className="text-[11px] py-1.5 px-3 rounded-lg"
                        >
                          Book Desk <ArrowRight className="w-3 h-3 ml-1" />
                        </MotionButton>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Empty Saved State */
                <div className="text-center py-12 px-4 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-[#746F66] flex items-center justify-center mx-auto">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">No Saved Spaces Yet</h4>
                  <p className="text-xs text-[#B8B3A8] max-w-xs mx-auto">
                    Tap the heart icon on any featured study space card to bookmark it for later review or instant booking.
                  </p>
                </div>
              )
            ) : (
              /* TAB 2: RESERVATIONS / PASSES */
              bookings.length > 0 ? (
                <div className="space-y-3.5">
                  {bookings.map((booking) => {
                    const isConfirmed = booking.status === "confirmed";

                    return (
                      <div
                        key={booking.id}
                        className={`p-4 rounded-2xl border transition-all space-y-3 ${
                          isConfirmed
                            ? "bg-white/[0.04] border-[#6C8B7F]/40 shadow-lg"
                            : "bg-white/[0.02] border-white/10 opacity-70"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-[#C8A07E] block">
                              PASS {booking.referenceCode}
                            </span>
                            <h4 className="text-sm font-bold text-white mt-0.5">{booking.spaceName}</h4>
                            <p className="text-[11px] text-[#B8B3A8]">{booking.spaceAddress}</p>
                          </div>

                          <span
                            className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold flex items-center gap-1 ${
                              isConfirmed
                                ? "bg-[#6C8B7F]/20 text-[#6C8B7F] border border-[#6C8B7F]/40"
                                : "bg-red-500/20 text-red-400 border border-red-500/30"
                            }`}
                          >
                            {isConfirmed ? (
                              <>
                                <CheckCircle2 className="w-3 h-3" /> Confirmed
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3 h-3" /> Cancelled
                              </>
                            )}
                          </span>
                        </div>

                        {/* Details pills */}
                        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 grid grid-cols-2 gap-2 text-[11px]">
                          <div>
                            <span className="text-[10px] text-[#746F66] block">Date & Slot</span>
                            <span className="text-white font-medium">{booking.date} • {booking.slotLabel}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#746F66] block">Time Window</span>
                            <span className="text-white font-medium">{booking.timeRange}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#746F66] block">Desks</span>
                            <span className="text-white font-medium">{booking.seats} Seat{booking.seats > 1 ? "s" : ""}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#746F66] block">Amount Paid (Demo)</span>
                            <span className="text-[#C8A07E] font-medium">
                              {booking.totalPrice > 0 ? `₹${booking.totalPrice}` : "Free"}
                            </span>
                          </div>
                        </div>

                        {/* Actions for active bookings */}
                        {isConfirmed && (
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-[#746F66]">
                              Simulated Active Reservation
                            </span>
                            <button
                              type="button"
                              onClick={() => cancelBooking(booking.id)}
                              className="text-xs text-red-400 hover:text-red-300 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Cancel Reservation
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Empty Reservations State */
                <div className="text-center py-12 px-4 space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-[#746F66] flex items-center justify-center mx-auto">
                    <CalendarCheck className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white">No Reservations Yet</h4>
                  <p className="text-xs text-[#B8B3A8] max-w-xs mx-auto">
                    Select any study space and click &quot;Reserve a Desk&quot; to generate an interactive digital desk pass.
                  </p>
                </div>
              )
            )}
          </div>

          {/* Footer Demo Info */}
          <div className="p-4 border-t border-white/10 bg-black/40 text-center">
            <span className="text-[10px] text-[#746F66]">
              StudySpot Prototype • Client-Side Local Storage Persistence
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
