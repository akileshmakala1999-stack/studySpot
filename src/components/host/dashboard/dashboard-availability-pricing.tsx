"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarClock,
  Clock,
  Users,
  IndianRupee,
  Save,
  CheckCircle2,
  Sparkles,
  Building2,
  Info,
} from "lucide-react";
import { HostListingSubmission } from "@/types";

interface DashboardAvailabilityPricingProps {
  listings: HostListingSubmission[];
  onUpdateListing: (updated: HostListingSubmission) => void;
}

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function DashboardAvailabilityPricing({
  listings,
  onUpdateListing,
}: DashboardAvailabilityPricingProps) {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(
    listings[0]?.id || ""
  );
  const [saveSuccess, setSaveSuccess] = useState(false);

  const currentListing = listings.find((l) => l.id === selectedSpaceId) || listings[0];

  // Local form state for the selected space
  const [openingTime, setOpeningTime] = useState(currentListing?.openingTime || "08:00 AM");
  const [closingTime, setClosingTime] = useState(currentListing?.closingTime || "10:00 PM");
  const [availableDays, setAvailableDays] = useState<string[]>(
    currentListing?.availableDays || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  );
  const [totalSeats, setTotalSeats] = useState<number>(currentListing?.totalSeats || 45);
  const [availableSeats, setAvailableSeats] = useState<number>(currentListing?.availableSeats || 25);
  const [hourlyRate, setHourlyRate] = useState<number>(currentListing?.hourlyRate || 150);

  // When selected space changes, re-sync state
  const handleSpaceChange = (id: string) => {
    setSelectedSpaceId(id);
    const target = listings.find((l) => l.id === id);
    if (target) {
      setOpeningTime(target.openingTime || "08:00 AM");
      setClosingTime(target.closingTime || "10:00 PM");
      setAvailableDays(target.availableDays || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]);
      setTotalSeats(target.totalSeats || 45);
      setAvailableSeats(target.availableSeats || 25);
      setHourlyRate(target.hourlyRate || 150);
      setSaveSuccess(false);
    }
  };

  const toggleDay = (day: string) => {
    if (availableDays.includes(day)) {
      if (availableDays.length === 1) return; // keep at least 1 day
      setAvailableDays(availableDays.filter((d) => d !== day));
    } else {
      setAvailableDays([...availableDays, day]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentListing) return;

    const validatedBookable = Math.min(availableSeats, totalSeats);
    const updated: HostListingSubmission = {
      ...currentListing,
      openingTime,
      closingTime,
      availableDays,
      totalSeats,
      availableSeats: validatedBookable,
      hourlyRate,
    };

    onUpdateListing(updated);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3500);
  };

  if (!currentListing) {
    return (
      <div className="glass-panel p-8 rounded-2xl border border-white/10 text-center">
        <Building2 className="w-10 h-10 text-stone-500 mx-auto mb-3" />
        <h3 className="text-lg font-serif text-cream">No Listings Found</h3>
        <p className="text-sm text-stone-400 mt-1">
          Submit a listing first via the Listing Wizard to configure operating schedule and pricing.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner & Selector */}
      <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-champagne" />
            <h2 className="text-lg sm:text-xl font-serif text-cream">Availability & Pricing Control</h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-400 mt-1">
            Configure live operating hours, open days, seat quota allocations, and hourly rates per desk.
          </p>
        </div>

        {/* Space Selector */}
        {listings.length > 1 && (
          <div className="flex items-center gap-2 min-w-[240px]">
            <label htmlFor="spaceSelect" className="text-xs text-stone-400 font-medium whitespace-nowrap">
              Active Space:
            </label>
            <select
              id="spaceSelect"
              value={selectedSpaceId}
              onChange={(e) => handleSpaceChange(e.target.value)}
              className="w-full bg-[#111614] border border-white/10 rounded-xl px-3 py-2 text-xs sm:text-sm text-cream focus:outline-none focus:border-champagne/40"
            >
              {listings.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Success Notification Alert */}
      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-xl bg-sage/15 border border-sage/30 flex items-center gap-3 text-sage"
          >
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <div className="text-xs sm:text-sm">
              <span className="font-semibold text-cream">Availability & Pricing Updated:</span> Operating hours,
              capacity limits, and rate of ₹{hourlyRate}/hr for <span className="text-champagne font-medium">{currentListing.name}</span> have been saved to local host storage.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Schedule & Operating Days */}
        <div className="lg:col-span-2 space-y-6">
          {/* Operating Hours Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Clock className="w-4 h-4 text-champagne" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
                Operating Schedule
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-stone-400 mb-1.5 font-medium">Opening Time</label>
                <input
                  type="text"
                  value={openingTime}
                  onChange={(e) => setOpeningTime(e.target.value)}
                  placeholder="e.g. 08:00 AM"
                  className="w-full bg-[#111614] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-champagne/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-stone-400 mb-1.5 font-medium">Closing Time</label>
                <input
                  type="text"
                  value={closingTime}
                  onChange={(e) => setClosingTime(e.target.value)}
                  placeholder="e.g. 10:00 PM"
                  className="w-full bg-[#111614] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-champagne/40"
                  required
                />
              </div>
            </div>

            {/* Days Open Selector */}
            <div className="pt-2">
              <label className="block text-xs text-stone-400 mb-2 font-medium">Weekly Operating Days</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                {DAYS_OF_WEEK.map((day) => {
                  const active = availableDays.includes(day);
                  return (
                    <button
                      type="button"
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                        active
                          ? "bg-champagne/15 border-champagne text-champagne shadow-sm"
                          : "bg-white/[0.02] border-white/10 text-stone-400 hover:text-stone-300 hover:border-white/20"
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-stone-500 mt-2">
                Students will only be able to reserve desks on the active days highlighted above.
              </p>
            </div>
          </div>

          {/* Seat Capacity Control Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Users className="w-4 h-4 text-champagne" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
                Seating & Capacity Allocations
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-stone-400 mb-1.5 font-medium">
                  Total Venue Capacity
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={totalSeats}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setTotalSeats(val);
                    if (availableSeats > val) setAvailableSeats(val);
                  }}
                  className="w-full bg-[#111614] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-champagne/40"
                  required
                />
                <span className="text-[11px] text-stone-500 mt-1 block">
                  Overall physical desks or chairs inside the facility.
                </span>
              </div>

              <div>
                <label className="block text-xs text-stone-400 mb-1.5 font-medium">
                  StudySpot Bookable Quota
                </label>
                <input
                  type="number"
                  min="1"
                  max={totalSeats}
                  value={availableSeats}
                  onChange={(e) => setAvailableSeats(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#111614] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-cream focus:outline-none focus:border-champagne/40"
                  required
                />
                <span className="text-[11px] text-stone-500 mt-1 block">
                  Maximum seats reserved specifically for StudySpot online bookings.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-champagne/80 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-stone-400 leading-relaxed">
                Keeping a buffer between total venue capacity and online booking quota ensures your walk-in
                visitors always have seating available during peak hours.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Live Summary */}
        <div className="space-y-6">
          {/* Rate Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <IndianRupee className="w-4 h-4 text-champagne" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-cream/90">
                Hourly Desk Rate
              </h3>
            </div>

            <div>
              <label className="block text-xs text-stone-400 mb-1.5 font-medium">Rate per Desk / Hour (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-champagne font-medium">₹</span>
                <input
                  type="number"
                  min="0"
                  max="10000"
                  step="10"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(parseInt(e.target.value) || 0)}
                  className="w-full bg-[#111614] border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-base font-semibold text-cream focus:outline-none focus:border-champagne/40"
                  required
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div>
              <span className="text-[11px] text-stone-400 block mb-2 font-medium">Recommended Benchmarks:</span>
              <div className="grid grid-cols-3 gap-2">
                {[80, 150, 220].map((preset) => (
                  <button
                    type="button"
                    key={preset}
                    onClick={() => setHourlyRate(preset)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all ${
                      hourlyRate === preset
                        ? "bg-champagne/20 border-champagne text-champagne"
                        : "bg-white/[0.03] border-white/10 text-stone-400 hover:text-stone-300"
                    }`}
                  >
                    ₹{preset}/hr
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Summary Card */}
          <div className="glass-panel p-6 rounded-2xl border border-champagne/20 bg-gradient-to-br from-champagne/[0.06] to-transparent space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-champagne" />
              <h4 className="text-sm font-serif text-cream">Listing Summary</h4>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-stone-400">Target Listing</span>
                <span className="text-cream font-medium truncate max-w-[150px]">{currentListing.name}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-stone-400">Daily Window</span>
                <span className="text-cream font-medium">
                  {openingTime} – {closingTime}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-stone-400">Open Days / Wk</span>
                <span className="text-cream font-medium">{availableDays.length} days</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-white/5">
                <span className="text-stone-400">Online Seats</span>
                <span className="text-champagne font-semibold">{availableSeats} seats</span>
              </div>
              <div className="flex justify-between pt-1.5">
                <span className="text-stone-400">Hourly Rate</span>
                <span className="text-cream font-semibold text-sm">₹{hourlyRate}/hr</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-3 py-3 px-4 rounded-xl bg-[#C8A07E] text-[#0B0F0E] font-bold text-xs uppercase tracking-wider hover:bg-[#D8B494] transition-all shadow-[0_4px_20px_rgba(200,160,126,0.35)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#0B0F0E]" />
              <span>Save Availability & Rates</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
