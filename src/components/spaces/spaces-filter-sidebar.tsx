"use client";

import React from "react";
import {
  RotateCcw,
  SlidersHorizontal,
  X,
  Wifi,
  Users,
  Volume2,
  DollarSign,
  Building,
  Check
} from "lucide-react";
import { SpaceCategory, NoiseLevel } from "@/types";
import { MotionButton } from "@/components/ui/button";

export interface SpacesFilterState {
  categories: SpaceCategory[];
  noiseLevels: NoiseLevel[];
  minWifiSpeed: number;
  minPrice: number;
  maxPrice: number;
  minCapacity: number;
  amenities: string[];
}

interface SpacesFilterSidebarProps {
  filters: SpacesFilterState;
  onChange: (updated: SpacesFilterState) => void;
  onClearAll: () => void;
  totalResults: number;
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

const ALL_CATEGORIES: SpaceCategory[] = ["Library", "Café", "Coworking", "Public Lounge"];
const ALL_NOISE_LEVELS: NoiseLevel[] = ["Silent", "Quiet", "Moderate", "Lively"];
const WIFI_SPEED_PRESETS = [
  { label: "Any Speed", value: 0 },
  { label: "100+ Mbps", value: 100 },
  { label: "200+ Mbps", value: 200 },
  { label: "500+ Mbps", value: 500 },
];
const CAPACITY_PRESETS = [
  { label: "Any Size", value: 0 },
  { label: "50+ Desks", value: 50 },
  { label: "80+ Desks", value: 80 },
  { label: "120+ Desks", value: 120 },
];
const ALL_AMENITIES = [
  "Wi-Fi",
  "Charging Outlets",
  "AC",
  "Parking",
  "Food & Drinks",
  "Private Rooms",
  "Restrooms",
];

export function SpacesFilterSidebar({
  filters,
  onChange,
  onClearAll,
  totalResults,
  isMobileDrawer = false,
  onCloseMobile,
}: SpacesFilterSidebarProps) {
  React.useEffect(() => {
    if (isMobileDrawer) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      if (isMobileDrawer) {
        document.body.style.overflow = "";
      }
    };
  }, [isMobileDrawer]);

  const toggleCategory = (category: SpaceCategory) => {
    const updated = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onChange({ ...filters, categories: updated });
  };

  const toggleNoise = (noise: NoiseLevel) => {
    const updated = filters.noiseLevels.includes(noise)
      ? filters.noiseLevels.filter((n) => n !== noise)
      : [...filters.noiseLevels, noise];
    onChange({ ...filters, noiseLevels: updated });
  };

  const toggleAmenity = (amenity: string) => {
    const updated = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    onChange({ ...filters, amenities: updated });
  };

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.noiseLevels.length > 0 ||
    filters.minWifiSpeed > 0 ||
    filters.minPrice > 0 ||
    filters.maxPrice < 500 ||
    filters.minCapacity > 0 ||
    filters.amenities.length > 0;

  return (
    <div className="space-y-6 text-sm">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#C8A07E]" />
          <h3 className="font-bold text-white text-base">Filter Spaces</h3>
          <span className="text-[11px] text-[#746F66]">({totalResults})</span>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-xs text-[#C8A07E] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Clear All
            </button>
          )}

          {isMobileDrawer && onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white cursor-pointer"
              aria-label="Close filters drawer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] block">
          Space Category
        </label>
        <div className="grid grid-cols-2 gap-2">
          {ALL_CATEGORIES.map((cat) => {
            const isChecked = filters.categories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleCategory(cat)}
                className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between cursor-pointer ${
                  isChecked
                    ? "bg-[#C8A07E]/20 border-[#C8A07E] text-white font-semibold"
                    : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{cat}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#C8A07E]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Noise Level */}
      <div className="space-y-2.5 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5 text-[#C8A07E]" /> Noise Level
        </label>
        <div className="grid grid-cols-2 gap-2">
          {ALL_NOISE_LEVELS.map((noise) => {
            const isChecked = filters.noiseLevels.includes(noise);
            return (
              <button
                key={noise}
                type="button"
                onClick={() => toggleNoise(noise)}
                className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between cursor-pointer ${
                  isChecked
                    ? "bg-[#6C8B7F]/20 border-[#6C8B7F] text-white font-semibold"
                    : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{noise}</span>
                {isChecked && <Check className="w-3.5 h-3.5 text-[#6C8B7F]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Budget Tier & Max Price */}
      <div className="space-y-2.5 pt-2 border-t border-white/5">
        <div className="flex items-center justify-between gap-1 flex-wrap">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5 whitespace-nowrap">
            <DollarSign className="w-3.5 h-3.5 text-[#C8A07E]" /> Hourly Budget
          </label>
          <span className="text-xs text-[#C8A07E] font-semibold whitespace-nowrap">
            ₹{filters.minPrice} – {filters.maxPrice >= 500 ? "₹500+" : `₹${filters.maxPrice}`}
          </span>
        </div>

        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={500}
            step={25}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-[#C8A07E] bg-white/10 rounded-lg cursor-pointer h-1.5"
            aria-label="Filter maximum hourly rate"
          />

          {/* Quick Price Buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => onChange({ ...filters, minPrice: 0, maxPrice: 0 })}
              className={`text-[11px] py-1 px-2.5 rounded-lg border cursor-pointer ${
                filters.maxPrice === 0
                  ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E]"
                  : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white"
              }`}
            >
              Free Only
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...filters, minPrice: 0, maxPrice: 150 })}
              className={`text-[11px] py-1 px-2.5 rounded-lg border cursor-pointer ${
                filters.minPrice === 0 && filters.maxPrice === 150
                  ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E]"
                  : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white"
              }`}
            >
              Under ₹150
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...filters, minPrice: 0, maxPrice: 500 })}
              className={`text-[11px] py-1 px-2.5 rounded-lg border cursor-pointer ${
                filters.maxPrice >= 500 && filters.minPrice === 0
                  ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E]"
                  : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white"
              }`}
            >
              Any Price
            </button>
          </div>
        </div>
      </div>

      {/* 4. Wi-Fi Speed Minimum */}
      <div className="space-y-2.5 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
          <Wifi className="w-3.5 h-3.5 text-[#C8A07E]" /> Minimum Wi-Fi Speed
        </label>
        <div className="grid grid-cols-2 gap-2">
          {WIFI_SPEED_PRESETS.map((preset) => {
            const isSelected = filters.minWifiSpeed === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChange({ ...filters, minWifiSpeed: preset.value })}
                className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? "bg-[#C8A07E]/20 border-[#C8A07E] text-white font-semibold"
                    : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{preset.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#C8A07E]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Seating Capacity */}
      <div className="space-y-2.5 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-[#6C8B7F]" /> Seating Capacity
        </label>
        <div className="grid grid-cols-2 gap-2">
          {CAPACITY_PRESETS.map((preset) => {
            const isSelected = filters.minCapacity === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChange({ ...filters, minCapacity: preset.value })}
                className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between cursor-pointer ${
                  isSelected
                    ? "bg-[#6C8B7F]/20 border-[#6C8B7F] text-white font-semibold"
                    : "bg-white/5 border-white/10 text-[#B8B3A8] hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                <span>{preset.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#6C8B7F]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6. Amenities Checklist */}
      <div className="space-y-2.5 pt-2 border-t border-white/5">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] block">
          Key Amenities
        </label>
        <div className="space-y-1.5">
          {ALL_AMENITIES.map((amenity) => {
            const isChecked = filters.amenities.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-white/5 cursor-pointer text-xs text-[#EFECE6] transition-colors"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleAmenity(amenity)}
                  className="rounded border-white/20 bg-white/5 text-[#C8A07E] focus:ring-[#C8A07E] focus:ring-offset-0 w-4 h-4 cursor-pointer"
                />
                <span>{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Action Bar */}
      {isMobileDrawer && onCloseMobile && (
        <div className="sticky bottom-0 -mx-5 -mb-6 p-4 bg-[#111614] border-t border-white/10 z-20 shadow-2xl">
          <MotionButton
            variant="bronze"
            size="default"
            onClick={onCloseMobile}
            className="w-full justify-center rounded-xl text-xs font-semibold shadow-xl"
          >
            Show {totalResults} Result{totalResults === 1 ? "" : "s"}
          </MotionButton>
        </div>
      )}
    </div>
  );
}
