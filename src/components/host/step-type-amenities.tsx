"use client";

import React from "react";
import {
  Compass,
  Volume2,
  Wifi,
  Wind,
  Zap,
  Check,
  Building,
  Coffee,
  Users,
  ShieldAlert,
  Sparkles
} from "lucide-react";
import { HostListingForm, SpaceCategory, NoiseLevel } from "@/types";

interface StepTypeAmenitiesProps {
  data: HostListingForm;
  onChange: (updated: Partial<HostListingForm>) => void;
  errors: Record<string, string>;
}

const CATEGORIES: { id: SpaceCategory; title: string; subtitle: string; icon: typeof Building }[] = [
  { id: "Library", title: "Library", subtitle: "Silent study reading rooms and academic reference halls", icon: Building },
  { id: "Café", title: "Study Café", subtitle: "Laptop-welcoming specialty coffee roasters with Wi-Fi", icon: Coffee },
  { id: "Coworking", title: "Coworking", subtitle: "Ergonomic flex desks, hot desks, and private phone pods", icon: Users },
  { id: "Public Lounge", title: "Public Lounge", subtitle: "Biophilic architectural spaces, atriums & gardens", icon: Compass },
];

const NOISE_LEVELS: { id: NoiseLevel; label: string; desc: string; dBRange: string }[] = [
  { id: "Silent", label: "Silent Discipline", desc: "Whisper-only or absolute zero talking", dBRange: "25–35 dB" },
  { id: "Quiet", label: "Quiet Ambiance", desc: "Low murmurs, subdued keyboard clatter", dBRange: "35–45 dB" },
  { id: "Moderate", label: "Moderate Buzz", desc: "Ambient background music and coffee bar sounds", dBRange: "45–55 dB" },
  { id: "Lively", label: "Lively / Social", desc: "Open collaborative discussion & team chatter", dBRange: "55–65 dB" },
];

const AMENITY_OPTIONS = [
  "Wi-Fi",
  "Charging Outlets",
  "AC",
  "Parking",
  "Food & Drinks",
  "Private Rooms",
  "Restrooms",
  "Outdoor Garden",
  "Ergonomic Chairs",
  "Standing Desks",
];

const OUTLET_OPTIONS: ("Abundant" | "Available" | "Limited")[] = [
  "Abundant",
  "Available",
  "Limited",
];

export function StepTypeAmenities({ data, onChange, errors }: StepTypeAmenitiesProps) {
  const toggleAmenity = (amenity: string) => {
    const updated = data.amenities.includes(amenity)
      ? data.amenities.filter((a) => a !== amenity)
      : [...data.amenities, amenity];
    onChange({ amenities: updated });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <Compass className="w-3.5 h-3.5" />
          <span>Step 2 of 5</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
          Space Classification & Amenities
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
          Define your venue category, acoustic noise discipline, and verified productivity amenities.
        </p>
      </div>

      {/* 1. Category Selection */}
      <div className="space-y-3 text-left">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span>Venue Category *</span>
          {errors.category && <span className="text-red-400 font-medium normal-case">{errors.category}</span>}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = data.category === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => onChange({ category: cat.id })}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  isSelected
                    ? "bg-[#C8A07E]/15 border-[#C8A07E] shadow-[0_0_20px_rgba(200,160,126,0.2)]"
                    : "bg-white/[0.03] border-white/10 hover:border-[#C8A07E]/40 hover:bg-white/[0.06]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? "bg-[#C8A07E] text-[#0B0F0E]"
                      : "bg-white/5 text-[#B8B3A8]"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{cat.title}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#C8A07E]" />}
                  </div>
                  <p className="text-xs text-[#B8B3A8] leading-relaxed">{cat.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Noise Level */}
      <div className="space-y-3 text-left pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-[#C8A07E]" /> Acoustic Noise Level *
          </span>
          {errors.noiseLevel && <span className="text-red-400 font-medium normal-case">{errors.noiseLevel}</span>}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {NOISE_LEVELS.map((noise) => {
            const isSelected = data.noiseLevel === noise.id;

            return (
              <div
                key={noise.id}
                onClick={() => onChange({ noiseLevel: noise.id })}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer text-left space-y-1.5 ${
                  isSelected
                    ? "bg-[#6C8B7F]/20 border-[#6C8B7F] shadow-[0_0_15px_rgba(108,139,127,0.25)]"
                    : "bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-white">{noise.label}</span>
                  <span className="text-[10px] text-[#6C8B7F] font-semibold">{noise.dBRange}</span>
                </div>
                <p className="text-[11px] text-[#B8B3A8] leading-tight">{noise.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Tech Specs: Wi-Fi Speed, Power Sockets, Air Conditioning */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/5 text-left">
        {/* Wi-Fi Bandwidth */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-[#C8A07E]" /> Wi-Fi Speed (Mbps) *
          </label>
          <div className="relative">
            <input
              type="number"
              min={10}
              max={1000}
              step={10}
              value={data.wifiSpeedMbps || ""}
              onChange={(e) => onChange({ wifiSpeedMbps: Number(e.target.value) })}
              placeholder="e.g. 250"
              className={`glass-input w-full h-11 rounded-xl px-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.wifiSpeedMbps ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          <span className="text-[11px] text-[#746F66] pl-1">Estimated tested download bandwidth</span>
        </div>

        {/* Power Socket Outlets */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-[#C8A07E]" /> Power Sockets *
          </label>
          <div className="relative flex items-center">
            <select
              value={data.powerOutlets}
              onChange={(e) => onChange({ powerOutlets: e.target.value as "Available" | "Abundant" | "Limited" })}
              className="glass-input w-full h-11 py-0 leading-[44px] rounded-xl px-4 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90"
            >
              {OUTLET_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#111614] text-white">
                  {opt} (at desks)
                </option>
              ))}
            </select>
          </div>
          <span className="text-[11px] text-[#746F66] pl-1">Outlets per desk availability</span>
        </div>

        {/* Air Conditioning Toggle */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5 text-[#6C8B7F]" /> Climate Control
          </label>
          <div
            onClick={() => onChange({ hasAirConditioning: !data.hasAirConditioning })}
            className={`h-11 px-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              data.hasAirConditioning
                ? "bg-[#6C8B7F]/20 border-[#6C8B7F] text-white"
                : "bg-white/5 border-white/10 text-[#B8B3A8]"
            }`}
          >
            <span className="text-xs font-medium">
              {data.hasAirConditioning ? "AC Equipped (Yes)" : "Natural Ventilation"}
            </span>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center ${
                data.hasAirConditioning ? "bg-[#6C8B7F] text-[#0B0F0E]" : "bg-white/10"
              }`}
            >
              {data.hasAirConditioning && <Check className="w-3.5 h-3.5" />}
            </div>
          </div>
          <span className="text-[11px] text-[#746F66] pl-1">Central HVAC or climate control</span>
        </div>
      </div>

      {/* 4. Amenities Checklist */}
      <div className="space-y-3 text-left pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
          <span>Included Amenities (Select all that apply) *</span>
          <span className="text-[11px] text-[#C8A07E] font-medium">{data.amenities.length} selected</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {AMENITY_OPTIONS.map((amenity) => {
            const isChecked = data.amenities.includes(amenity);

            return (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`p-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between cursor-pointer ${
                  isChecked
                    ? "bg-[#C8A07E]/20 border-[#C8A07E] text-white font-semibold"
                    : "bg-white/[0.03] border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{amenity}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#C8A07E]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
