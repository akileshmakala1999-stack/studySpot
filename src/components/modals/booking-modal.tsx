"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  QrCode,
  ArrowRight,
  RotateCcw,
  MapPin,
  Wifi,
  Volume2
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { TimeSlot, DemoBooking } from "@/types";
import { MotionButton } from "@/components/ui/button";

export function BookingModal() {
  const {
    bookingSpace,
    setBookingSpace,
    timeSlots,
    createBooking,
    cancelBooking,
    setSavedDrawerOpen,
    setSavedDrawerTab,
    currentUser,
    setAuthModalOpen,
  } = useApp();

  // Next 7 days generator
  const [datesList, setDatesList] = useState<{ id: string; label: string; shortLabel: string; subLabel: string }[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("Today");
  const [selectedSlotId, setSelectedSlotId] = useState<string>("slot-morning");
  const [seats, setSeats] = useState<number>(1);
  const [confirmedBooking, setConfirmedBooking] = useState<DemoBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // Generate dates
    const days: { id: string; label: string; shortLabel: string; subLabel: string }[] = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dayName = i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "short" });
      const shortDay = i === 0 ? "Today" : i === 1 ? "Tmrw" : d.toLocaleDateString("en-US", { weekday: "short" });
      const dateString = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      days.push({
        id: dayName,
        label: dayName,
        shortLabel: shortDay,
        subLabel: dateString,
      });
    }
    setDatesList(days);
    if (days.length > 0) setSelectedDate(days[0].label);
  }, []);

  // Reset state when space changes
  useEffect(() => {
    if (bookingSpace) {
      setConfirmedBooking(null);
      setSeats(1);
      setErrorMessage(null);
      setSelectedSlotId("slot-morning");
    }
  }, [bookingSpace]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && bookingSpace) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [bookingSpace]);

  if (!bookingSpace) return null;

  const handleClose = () => {
    setBookingSpace(null);
    setConfirmedBooking(null);
    setErrorMessage(null);
  };

  const activeSlot = timeSlots.find((s) => s.id === selectedSlotId) || timeSlots[0];
  const hourlyRate = bookingSpace.hourlyRate || 0;
  const durationHours = activeSlot ? activeSlot.hours : 3;
  const totalPrice = hourlyRate * durationHours * seats;

  const isSlotSoldOut = (activeSlot?.remainingCapacity ?? 0) <= 0;
  const hasInsufficientSeats = seats > (activeSlot?.remainingCapacity ?? 0);
  const isBookingDisabled = isSlotSoldOut || hasInsufficientSeats || seats <= 0;

  const handleSelectSlot = (slotId: string) => {
    setSelectedSlotId(slotId);
    setErrorMessage(null);
    const chosen = timeSlots.find((s) => s.id === slotId);
    if (chosen && chosen.remainingCapacity > 0 && seats > chosen.remainingCapacity) {
      setSeats(chosen.remainingCapacity);
    }
  };

  const handleConfirmReservation = () => {
    if (isBookingDisabled) {
      setErrorMessage("Selected time slot does not have sufficient desk capacity.");
      return;
    }

    const newBooking = createBooking({
      spaceId: bookingSpace.id,
      spaceName: bookingSpace.name,
      spaceCategory: bookingSpace.category,
      spaceImageUrl: bookingSpace.imageUrl,
      spaceAddress: `${bookingSpace.address}, ${bookingSpace.city}`,
      date: selectedDate,
      slotId: activeSlot.id,
      slotLabel: activeSlot.label,
      timeRange: activeSlot.timeRange,
      seats,
      hourlyRate,
      totalPrice,
    });

    if (newBooking) {
      setConfirmedBooking(newBooking);
      setErrorMessage(null);
    } else {
      setErrorMessage("Unable to reserve: Requested slot capacity is full.");
    }
  };

  const handleCancelJustBooked = () => {
    if (confirmedBooking) {
      cancelBooking(confirmedBooking.id);
      setConfirmedBooking(null);
    }
  };

  const handleViewInDrawer = () => {
    handleClose();
    setSavedDrawerTab("bookings");
    setSavedDrawerOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        onClick={handleClose}
        className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="bg-[#111614] rounded-3xl max-w-xl w-full p-5 sm:p-6 space-y-4 border border-white/20 relative shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85)] my-auto max-h-[88vh] overflow-y-auto scrollbar-thin"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Desk Pass</span>
              </div>
              <h2 id="booking-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
                {confirmedBooking ? "Reservation Confirmed!" : `Reserve at ${bookingSpace.name}`}
              </h2>
              <p className="text-xs text-[#B8B3A8] mt-0.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#6C8B7F]" />
                {bookingSpace.address}, {bookingSpace.city}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!confirmedBooking ? (
            /* Booking Flow Form */
            <div className="space-y-5">
              {/* Demo Mode Notice */}
              <div className="p-3 rounded-2xl bg-[#C8A07E]/10 border border-[#C8A07E]/25 text-xs text-[#EFECE6] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#C8A07E] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#C8A07E]">Demo Reservation Mode:</span> Experience live seat counters, duration calculators, and QR pass generation without real payment processing.
                </div>
              </div>

              {/* Error Message if Any */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Step 1: Select Date */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C8A07E]" /> 1. Select Day
                  </span>
                  <span className="text-[#746F66] text-[11px] font-normal">Next 7 days</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2">
                  {datesList.map((d) => {
                    const isSelected = selectedDate === d.label;
                    return (
                      <button
                        key={d.label}
                        type="button"
                        onClick={() => setSelectedDate(d.label)}
                        className={`py-2 px-1 rounded-xl text-center border transition-all cursor-pointer min-w-0 ${
                          isSelected
                            ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E] shadow-[0_0_15px_rgba(200,160,126,0.4)]"
                            : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <span className="block text-[11px] sm:text-xs font-semibold">{d.label === "Tomorrow" ? "Tmrw" : d.label}</span>
                        <span className="block text-[9px] sm:text-[10px] opacity-80 truncate">{d.subLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Available Time Slot */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C8A07E]" /> 2. Choose Time Slot & Hours
                  </span>
                  <span className="text-[#6C8B7F] text-[11px] font-normal">Simulated Live Capacity</span>
                </div>
                <div className="space-y-2">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedSlotId === slot.id;
                    const isSoldOut = slot.remainingCapacity <= 0;
                    const isLowCapacity = slot.remainingCapacity > 0 && slot.remainingCapacity <= 3;

                    return (
                      <div
                        key={slot.id}
                        onClick={() => handleSelectSlot(slot.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-[#C8A07E]/15 border-[#C8A07E] shadow-[0_0_15px_rgba(200,160,126,0.2)]"
                            : isSoldOut
                            ? "bg-white/[0.02] border-white/5 opacity-50"
                            : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? "border-[#C8A07E] bg-[#C8A07E]" : "border-white/30"
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#0B0F0E]" />}
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-white block">
                              {slot.label}
                            </span>
                            <span className="text-xs text-[#B8B3A8]">{slot.timeRange}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-white block">
                            {slot.hours} Hours
                          </span>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-medium inline-block mt-0.5 ${
                              isSoldOut
                                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                                : isLowCapacity
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                : "bg-[#6C8B7F]/20 text-[#6C8B7F] border border-[#6C8B7F]/30"
                            }`}
                          >
                            {isSoldOut ? "Fully Booked (0 seats)" : `${slot.remainingCapacity} seats left`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Desks Counter */}
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C8A07E]" /> Desks / Seats
                  </span>
                  <span className="text-[11px] text-[#B8B3A8] block">
                    {isSlotSoldOut ? "No desks available for this slot" : "Adjacent quiet study desks"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSeats((prev) => Math.max(1, prev - 1))}
                    disabled={seats <= 1 || isSlotSoldOut}
                    className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold text-base hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Decrease seats"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-bold text-base text-white">
                    {isSlotSoldOut ? 0 : seats}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSeats((prev) => Math.min(4, prev + 1))}
                    disabled={
                      isSlotSoldOut ||
                      seats >= 4 ||
                      seats >= (activeSlot?.remainingCapacity || 0)
                    }
                    className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center font-bold text-base hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Increase seats"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Breakdown Calculation */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#B8B3A8]">
                  <span>Base Rate</span>
                  <span>{hourlyRate > 0 ? `₹${hourlyRate} / hr` : "Free Community Spot"}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#B8B3A8]">
                  <span>Duration</span>
                  <span>{durationHours} Hours</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#B8B3A8]">
                  <span>Quantity</span>
                  <span>{isSlotSoldOut ? 0 : seats} Desk{seats > 1 && !isSlotSoldOut ? "s" : ""}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6C8B7F]">
                  <span>Platform Fee (Demo)</span>
                  <span>₹0 (Waived)</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-white block">Estimated Total</span>
                    <span className="text-[10px] text-[#746F66]">Zero actual cost for prototype</span>
                  </div>
                  <span className="text-xl font-bold text-[#C8A07E]">
                    {isSlotSoldOut ? "₹0" : totalPrice > 0 ? `₹${totalPrice}` : "₹0 (Free)"}
                  </span>
                </div>
              </div>

              {/* Current Persona Badge / Sign In Shortcut */}
              <div className="flex items-center justify-between text-xs px-1 text-[#B8B3A8]">
                <span>
                  Reserving as: <strong className="text-white">{currentUser ? currentUser.name : "Guest Explorer"}</strong>
                </span>
                {!currentUser && (
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="text-[#C8A07E] hover:underline cursor-pointer"
                  >
                    Switch to Student / Host Profile
                  </button>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#B8B3A8] hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <MotionButton
                  type="button"
                  variant={isBookingDisabled ? "glass" : "bronze"}
                  size="default"
                  onClick={handleConfirmReservation}
                  disabled={isBookingDisabled}
                  className={`flex-1 justify-center rounded-xl text-xs font-semibold shadow-lg ${
                    isBookingDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                  }`}
                >
                  {isSlotSoldOut ? (
                    "Slot Fully Booked"
                  ) : hasInsufficientSeats ? (
                    "Insufficient Seats Left"
                  ) : (
                    <>
                      Confirm Desk Pass (Demo) <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </>
                  )}
                </MotionButton>
              </div>
            </div>
          ) : (
            /* Confirmation Pass View */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              {/* Pass Card with SVG QR code aesthetic */}
              <div className="relative rounded-3xl overflow-hidden border border-[#C8A07E]/40 bg-gradient-to-b from-[#131917] to-[#0B0F0E] p-6 shadow-2xl">
                {/* Top ribbon */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#6C8B7F]/20 border border-[#6C8B7F]/40 flex items-center justify-center text-[#6C8B7F]">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        StudySpot Digital Pass
                      </span>
                      <span className="text-[10px] text-[#6C8B7F] font-semibold">Active & Confirmed</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">
                      Ref Code
                    </span>
                    <span className="text-sm font-mono font-bold text-[#C8A07E]">
                      {confirmedBooking.referenceCode}
                    </span>
                  </div>
                </div>

                {/* Body details */}
                <div className="py-4 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-[#746F66] uppercase block">Space</span>
                    <span className="font-semibold text-white block">{confirmedBooking.spaceName}</span>
                    <span className="text-[11px] text-[#B8B3A8] block">{confirmedBooking.spaceCategory}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#746F66] uppercase block">Guest</span>
                    <span className="font-semibold text-white block">{confirmedBooking.userName}</span>
                    <span className="text-[11px] text-[#B8B3A8] block">{confirmedBooking.userEmail}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#746F66] uppercase block">Date & Slot</span>
                    <span className="font-semibold text-white block">
                      {confirmedBooking.date} • {confirmedBooking.slotLabel}
                    </span>
                    <span className="text-[11px] text-[#C8A07E] block">{confirmedBooking.timeRange}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#746F66] uppercase block">Desks & Fee</span>
                    <span className="font-semibold text-white block">
                      {confirmedBooking.seats} Seat{confirmedBooking.seats > 1 ? "s" : ""}
                    </span>
                    <span className="text-[11px] text-[#6C8B7F] font-semibold block">
                      {confirmedBooking.totalPrice > 0 ? `₹${confirmedBooking.totalPrice} Paid (Demo)` : "Free Entry"}
                    </span>
                  </div>
                </div>

                {/* Cut-out ticket dividers */}
                <div className="relative py-2 my-2 flex items-center justify-between">
                  <div className="w-full border-t border-dashed border-white/20" />
                </div>

                {/* Simulated QR Code Graphic */}
                <div className="flex items-center justify-between pt-1">
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">
                      Check-In Scanner
                    </span>
                    <p className="text-[11px] text-[#B8B3A8] max-w-[200px]">
                      Show this pass at the front reception or scan at the turnstile kiosk.
                    </p>
                  </div>

                  <div className="p-2 rounded-xl bg-white flex items-center justify-center shadow-lg">
                    {/* Stylized QR Code SVG */}
                    <svg
                      className="w-16 h-16 text-[#0B0F0E]"
                      viewBox="0 0 100 100"
                      fill="currentColor"
                    >
                      {/* Top Left Pos */}
                      <rect x="10" y="10" width="24" height="24" fill="#0B0F0E" />
                      <rect x="14" y="14" width="16" height="16" fill="white" />
                      <rect x="18" y="18" width="8" height="8" fill="#0B0F0E" />
                      {/* Top Right Pos */}
                      <rect x="66" y="10" width="24" height="24" fill="#0B0F0E" />
                      <rect x="70" y="14" width="16" height="16" fill="white" />
                      <rect x="74" y="18" width="8" height="8" fill="#0B0F0E" />
                      {/* Bottom Left Pos */}
                      <rect x="10" y="66" width="24" height="24" fill="#0B0F0E" />
                      <rect x="14" y="70" width="16" height="16" fill="white" />
                      <rect x="18" y="74" width="8" height="8" fill="#0B0F0E" />
                      {/* Data dots */}
                      <rect x="42" y="12" width="6" height="6" />
                      <rect x="52" y="18" width="6" height="6" />
                      <rect x="42" y="28" width="6" height="6" />
                      <rect x="12" y="44" width="6" height="6" />
                      <rect x="24" y="52" width="6" height="6" />
                      <rect x="42" y="42" width="16" height="16" />
                      <rect x="46" y="46" width="8" height="8" fill="white" />
                      <rect x="66" y="44" width="6" height="6" />
                      <rect x="76" y="52" width="8" height="6" />
                      <rect x="42" y="68" width="8" height="6" />
                      <rect x="56" y="74" width="6" height="6" />
                      <rect x="68" y="68" width="16" height="16" />
                      <rect x="72" y="72" width="8" height="8" fill="white" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Actions row: View in drawer or Cancel pass */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCancelJustBooked}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Cancel & Release Seat
                </button>

                <MotionButton
                  type="button"
                  variant="bronze"
                  size="default"
                  onClick={handleViewInDrawer}
                  className="w-full sm:flex-1 justify-center rounded-xl text-xs font-semibold"
                >
                  View in My Reservations <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </MotionButton>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
