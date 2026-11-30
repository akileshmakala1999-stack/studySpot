"use client";

import React from "react";
import { Clock, Calendar, Users, DollarSign, Sparkles, Check, AlertCircle } from "lucide-react";
import { HostListingForm, BudgetTier } from "@/types";

interface StepCapacityPricingProps {
  data: HostListingForm;
  onChange: (updated: Partial<HostListingForm>) => void;
  errors: Record<string, string>;
}

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const TIME_OPTIONS = [
  "06:00 AM",
  "07:00 AM",
  "07:30 AM",
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "04:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
  "10:00 PM",
  "11:00 PM",
  "12:00 AM (Midnight)",
];

export function StepCapacityPricing({ data, onChange, errors }: StepCapacityPricingProps) {
  const toggleDay = (day: string) => {
    const updated = data.availableDays.includes(day)
      ? data.availableDays.filter((d) => d !== day)
      : [...data.availableDays, day];
    onChange({ availableDays: updated });
  };

  const handleSelectAllDays = () => {
    onChange({ availableDays: ALL_DAYS });
  };

  const handleSelectWeekdays = () => {
    onChange({ availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] });
  };

  const handleSelectWeekends = () => {
    onChange({ availableDays: ["Saturday", "Sunday"] });
  };

  // Compute calculated budget tier
  const getBudgetTier = (rate: number): { tier: BudgetTier; label: string; desc: string } => {
    if (rate === 0) return { tier: "Free", label: "Free Admission", desc: "No charge for verified student or public visitors" };
    if (rate <= 150) return { tier: "Budget", label: "Budget Tier", desc: "Accessible daily rate under ₹150/hr" };
    if (rate <= 300) return { tier: "Moderate", label: "Moderate Tier", desc: "Balanced standard rate for cafés and workspaces" };
    return { tier: "Premium", label: "Premium Tier", desc: "Executive flex desks or specialized amenities" };
  };

  const budgetInfo = getBudgetTier(data.hourlyRate);

  return (
    <div className="space-y-8 text-left">
      {/* Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <Clock className="w-3.5 h-3.5" />
          <span>Step 4 of 5</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
          Operating Hours, Seating & Rates
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
          Configure daily operational hours, seat inventory available for reservation, and hourly rates.
        </p>
      </div>

      {/* 1. Operating Times */}
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C8A07E]" /> Daily Operating Schedule *
          </span>
          {(errors.openingTime || errors.closingTime) && (
            <span className="text-red-400 font-medium normal-case">
              {errors.openingTime || errors.closingTime}
            </span>
          )}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Opening Time */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#746F66] uppercase block font-semibold">Opening Time</span>
            <div className="relative flex items-center">
              <select
                value={data.openingTime}
                onChange={(e) => onChange({ openingTime: e.target.value })}
                className="glass-input w-full h-11 py-0 leading-[44px] rounded-xl px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t} className="bg-[#111614] text-white">
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Closing Time */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#746F66] uppercase block font-semibold">Closing Time</span>
            <div className="relative flex items-center">
              <select
                value={data.closingTime}
                onChange={(e) => onChange({ closingTime: e.target.value })}
                className="glass-input w-full h-11 py-0 leading-[44px] rounded-xl px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
              >
                {TIME_OPTIONS.map((t) => (
                  <option key={t} value={t} className="bg-[#111614] text-white">
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Available Days */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#6C8B7F]" /> Open Days *
          </label>
          {/* Quick Presets */}
          <div className="flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={handleSelectAllDays}
              className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-[#B8B3A8] hover:text-white transition-colors"
            >
              Everyday (7)
            </button>
            <button
              type="button"
              onClick={handleSelectWeekdays}
              className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-[#B8B3A8] hover:text-white transition-colors"
            >
              Weekdays (M-F)
            </button>
            <button
              type="button"
              onClick={handleSelectWeekends}
              className="px-2 py-0.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-[#B8B3A8] hover:text-white transition-colors"
            >
              Weekends
            </button>
          </div>
        </div>

        {errors.availableDays && (
          <p className="text-[11px] text-red-400 font-medium pl-1">{errors.availableDays}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {ALL_DAYS.map((day) => {
            const isSelected = data.availableDays.includes(day);

            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`py-2.5 px-2 rounded-xl border text-xs font-medium text-center transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#6C8B7F]/20 border-[#6C8B7F] text-white font-semibold"
                    : "bg-white/[0.03] border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{day.substring(0, 3)}</span>
                {isSelected && <span className="block text-[10px] text-[#6C8B7F]">✓ Open</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Seating Capacity (Total vs Bookable) */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#C8A07E]" /> Seating Capacity *
          </span>
          {(errors.totalSeats || errors.availableSeats) && (
            <span className="text-red-400 font-medium normal-case">
              {errors.totalSeats || errors.availableSeats}
            </span>
          )}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Total Space Capacity */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#746F66] uppercase block font-semibold">Total Physical Seats</span>
            <input
              type="number"
              min={1}
              max={1000}
              value={data.totalSeats || ""}
              onChange={(e) => onChange({ totalSeats: Number(e.target.value) })}
              placeholder="e.g. 80"
              className={`glass-input w-full h-11 rounded-xl px-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.totalSeats ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
            <span className="text-[11px] text-[#746F66] pl-1">Total physical chairs/desks across venue</span>
          </div>

          {/* Bookable on StudySpot */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-[#746F66] uppercase block font-semibold">StudySpot Bookable Desks</span>
            <input
              type="number"
              min={1}
              max={data.totalSeats || 500}
              value={data.availableSeats || ""}
              onChange={(e) => onChange({ availableSeats: Number(e.target.value) })}
              placeholder="e.g. 25"
              className={`glass-input w-full h-11 rounded-xl px-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.availableSeats ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
            <span className="text-[11px] text-[#746F66] pl-1">Reserved slot pool for StudySpot passes</span>
          </div>
        </div>
      </div>

      {/* 4. Pricing / Hourly Rate */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-[#C8A07E]" /> Hourly Pricing Rate (INR) *
          </span>
          {errors.hourlyRate && <span className="text-red-400 font-medium normal-case">{errors.hourlyRate}</span>}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
          <div className="sm:col-span-5 space-y-1.5">
            <div className="relative">
              <span className="text-sm font-bold text-[#C8A07E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                ₹
              </span>
              <input
                type="number"
                min={0}
                max={5000}
                step={10}
                value={data.hourlyRate}
                onChange={(e) => onChange({ hourlyRate: Math.max(0, Number(e.target.value)) })}
                placeholder="0"
                className={`glass-input w-full h-11 rounded-xl pl-9 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                  errors.hourlyRate ? "border-red-500/80 bg-red-950/20" : ""
                }`}
              />
            </div>
            <span className="text-[11px] text-[#746F66] pl-1">Set ₹0 for Free Community or Library entry</span>
          </div>

          {/* Computed Tier Card */}
          <div className="sm:col-span-7 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C8A07E]" />
                {budgetInfo.label}
              </span>
              <span className="text-xs font-bold text-[#C8A07E]">
                {data.hourlyRate === 0 ? "Free Entry" : `₹${data.hourlyRate} / hr`}
              </span>
            </div>
            <p className="text-[11px] text-[#B8B3A8] leading-tight">
              {budgetInfo.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
