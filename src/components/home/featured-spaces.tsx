"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import {
  Sparkles,
  RotateCcw,
  ArrowRight,
  Info,
  CalendarCheck,
  MapPin,
  ExternalLink,
  Compass,
  ChevronDown
} from "lucide-react";
import { SAMPLE_STUDY_SPACES } from "@/lib/sample-data";
import { MotionButton } from "@/components/ui/button";
import { useApp } from "@/context/app-context";
import { SpaceCard } from "@/components/spaces/space-card";

interface FeaturedSpacesProps {
  filterCriteria?: {
    location?: string;
    category?: string;
    budget?: string;
    moodId?: string;
  } | null;
  onResetFilter?: () => void;
  selectedModalSpaceId?: string | null;
  onCloseModal?: () => void;
}

const POPULAR_STATE_OPTIONS = [
  { name: "Delhi", label: "Delhi NCR" },
  { name: "Maharashtra", label: "Maharashtra (Mumbai)" },
  { name: "Karnataka", label: "Karnataka (Bengaluru)" },
  { name: "Telangana", label: "Telangana (Hyderabad)" },
  { name: "Tamil Nadu", label: "Tamil Nadu (Chennai)" },
  { name: "West Bengal", label: "West Bengal (Kolkata)" },
  { name: "Goa", label: "Goa (Panaji)" },
  { name: "Rajasthan", label: "Rajasthan (Jaipur)" },
  { name: "Kerala", label: "Kerala (Kochi)" },
  { name: "Uttar Pradesh", label: "Uttar Pradesh" },
  { name: "Gujarat", label: "Gujarat (Ahmedabad)" },
  { name: "Chandigarh", label: "Punjab & Chandigarh" },
];

export function FeaturedSpaces({
  filterCriteria,
  onResetFilter,
  selectedModalSpaceId,
  onCloseModal,
}: FeaturedSpacesProps) {
  const {
    setBookingSpace,
    activeCategoryFilter,
    setActiveCategoryFilter,
  } = useApp();

  const [internalModalId, setInternalModalId] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string>("All");
  const [selectedCity, setSelectedCity] = useState<string>("All");

  const activeModalId =
    selectedModalSpaceId !== undefined && selectedModalSpaceId !== null
      ? selectedModalSpaceId
      : internalModalId;

  const handleCloseModal = () => {
    setInternalModalId(null);
    if (onCloseModal) onCloseModal();
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };
    if (activeModalId) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalId]);

  // Reset filters if active category changes
  useEffect(() => {
    setSelectedState("All");
    setSelectedCity("All");
  }, [activeCategoryFilter]);

  // Combined filter: search criteria, category filter, state filter, and city filter
  const filteredSpaces = useMemo(() => {
    return SAMPLE_STUDY_SPACES.filter((space) => {
      // Global Category Filter from CategoryGrid
      if (activeCategoryFilter && space.category !== activeCategoryFilter) {
        return false;
      }

      // State Filter
      if (selectedState !== "All" && space.state?.toLowerCase() !== selectedState.toLowerCase()) {
        return false;
      }

      // City Filter
      if (selectedCity !== "All" && space.city.toLowerCase() !== selectedCity.toLowerCase()) {
        return false;
      }

      if (!filterCriteria) return true;

      // Location filter from Hero search
      if (filterCriteria.location && filterCriteria.location.trim()) {
        const q = filterCriteria.location.toLowerCase().trim();
        const matchLoc =
          space.address.toLowerCase().includes(q) ||
          space.neighborhood.toLowerCase().includes(q) ||
          space.city.toLowerCase().includes(q) ||
          (space.state && space.state.toLowerCase().includes(q)) ||
          space.name.toLowerCase().includes(q);
        if (!matchLoc) return false;
      }

      // Category filter from Hero Search
      if (filterCriteria.category && filterCriteria.category !== "all") {
        if (space.category !== filterCriteria.category) return false;
      }

      // Budget filter
      if (filterCriteria.budget && filterCriteria.budget !== "all") {
        if (space.budgetTier !== filterCriteria.budget) return false;
      }

      return true;
    });
  }, [activeCategoryFilter, selectedState, selectedCity, filterCriteria]);

  // Available states for currently filtered category
  const availableStates = useMemo(() => {
    const categoryPool = activeCategoryFilter
      ? SAMPLE_STUDY_SPACES.filter((s) => s.category === activeCategoryFilter)
      : SAMPLE_STUDY_SPACES;
    const stateSet = new Set<string>();
    categoryPool.forEach((s) => {
      if (s.state) stateSet.add(s.state);
    });
    return ["All", ...Array.from(stateSet).sort()];
  }, [activeCategoryFilter]);

  // Available cities for currently filtered category and selected state
  const availableCities = useMemo(() => {
    let pool = activeCategoryFilter
      ? SAMPLE_STUDY_SPACES.filter((s) => s.category === activeCategoryFilter)
      : SAMPLE_STUDY_SPACES;
    if (selectedState !== "All") {
      pool = pool.filter((s) => s.state?.toLowerCase() === selectedState.toLowerCase());
    }
    const citySet = new Set<string>();
    pool.forEach((s) => citySet.add(s.city));
    return ["All", ...Array.from(citySet).sort()];
  }, [activeCategoryFilter, selectedState]);

  const handleClearAllFilters = () => {
    setActiveCategoryFilter(null);
    setSelectedState("All");
    setSelectedCity("All");
    if (onResetFilter) onResetFilter();
  };

  const hasAnyFilter = !!filterCriteria || !!activeCategoryFilter || selectedState !== "All" || selectedCity !== "All";
  const activeSpace = SAMPLE_STUDY_SPACES.find((s) => s.id === activeModalId);

  // Determine section heading
  const sectionTitle = activeCategoryFilter
    ? activeCategoryFilter === "Library"
      ? "Real Public & Heritage Libraries Across India"
      : activeCategoryFilter === "Café"
      ? "Real Study Cafés Across India"
      : activeCategoryFilter === "Coworking"
      ? "Real Coworking Spaces Across India"
      : "Real Public Study Spaces Across India"
    : "Curated Study Spaces Across India";

  const categoryPlural = activeCategoryFilter
    ? activeCategoryFilter === "Library"
      ? "Libraries"
      : activeCategoryFilter === "Café"
      ? "Study Cafés"
      : activeCategoryFilter === "Coworking"
      ? "Coworking Hubs"
      : "Public Study Spaces"
    : "Study Spaces";

  return (
    <section id="featured" className="py-12 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-28">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
            <Compass className="w-3.5 h-3.5" />
            <span>Pan-India Study Network • Actual Verified Locations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            {sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl">
            {activeCategoryFilter
              ? `Showing actual real-world ${categoryPlural.toLowerCase()} across major Indian cities. Each card includes exact street address and direct Google Maps navigation.`
              : "Explore authentic, real-world study spaces across India with noise telemetry, seat availability and instant Google Maps links."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeCategoryFilter && (
            <span className="text-xs text-[#EFECE6] bg-[#C8A07E]/20 border border-[#C8A07E]/40 px-3.5 py-1.5 rounded-xl font-medium">
              Category: <strong className="text-[#C8A07E]">{activeCategoryFilter}</strong> ({filteredSpaces.length} {filteredSpaces.length === 1 ? "Space" : "Spaces"})
            </span>
          )}

          <Link
            href={activeCategoryFilter ? `/spaces?category=${encodeURIComponent(activeCategoryFilter)}` : "/spaces"}
            className="text-xs text-[#C8A07E] hover:underline bg-[#C8A07E]/10 hover:bg-[#C8A07E]/20 px-3.5 py-1.5 rounded-xl border border-[#C8A07E]/30 inline-flex items-center gap-1.5 font-semibold transition-colors"
          >
            <span>Open Pan-India Directory</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          {hasAnyFilter && (
            <button
              onClick={handleClearAllFilters}
              className="inline-flex items-center gap-1.5 text-xs text-[#C8A07E] hover:underline bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-xl border border-[#C8A07E]/30 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Pan-India State & City Filter Toolbar */}
      <div className="mb-8 p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#C8A07E]" />
            <span className="text-xs font-semibold text-white tracking-wide uppercase">
              Pan-India State & City Explorer ({availableStates.length - 1} States / UTs Available)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* State Select Dropdown */}
            <div className="relative">
              <select
                aria-label="Filter by State"
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedCity("All");
                }}
                className="text-xs bg-[#161D1A] text-white border border-[#C8A07E]/40 rounded-xl px-3 py-1.5 pr-8 appearance-none focus:outline-none focus:border-[#C8A07E] cursor-pointer"
              >
                <option value="All">All 28+ States & UTs</option>
                {availableStates.filter((s) => s !== "All").map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#C8A07E]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* City Select Dropdown */}
            <div className="relative">
              <select
                aria-label="Filter by City"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-xs bg-[#161D1A] text-white border border-white/20 rounded-xl px-3 py-1.5 pr-8 appearance-none focus:outline-none focus:border-[#C8A07E] cursor-pointer"
              >
                <option value="All">
                  {selectedState === "All" ? `All Cities (${availableCities.length - 1})` : `All Cities in ${selectedState}`}
                </option>
                {availableCities.filter((c) => c !== "All").map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#B8B3A8]">
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Popular States of India Quick Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[#C8A07E] font-semibold shrink-0 flex items-center gap-1.5 py-1">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A07E]" /> Popular States:
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedState("All");
              setSelectedCity("All");
            }}
            className={`px-3 py-1.5 rounded-xl shrink-0 border transition-all cursor-pointer font-medium ${
              selectedState === "All"
                ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E] shadow-sm shadow-[#C8A07E]/25"
                : "bg-white/5 text-[#B8B3A8] border-white/10 hover:border-[#C8A07E]/30 hover:text-white"
            }`}
          >
            All States (28+)
          </button>
          {POPULAR_STATE_OPTIONS.map((st) => {
            const isSelected = selectedState.toLowerCase() === st.name.toLowerCase();
            return (
              <button
                key={st.name}
                type="button"
                onClick={() => {
                  setSelectedState(st.name);
                  setSelectedCity("All");
                }}
                className={`px-3 py-1.5 rounded-xl shrink-0 border transition-all cursor-pointer font-medium ${
                  isSelected
                    ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E] shadow-sm shadow-[#C8A07E]/25"
                    : "bg-white/5 text-[#B8B3A8] border-white/10 hover:border-[#C8A07E]/30 hover:text-white"
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid or Empty Filter Result */}
      {filteredSpaces.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      ) : (
        /* Empty Filter State */
        <div className="glass-card p-10 text-center rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Matching Indian Spaces</h3>
          <p className="text-xs text-[#B8B3A8] leading-relaxed">
            No study spaces currently match all of your selected criteria in {selectedCity !== "All" ? selectedCity : "this category"}. Reset filters to view all verified spaces throughout India.
          </p>
          <MotionButton
            variant="bronze"
            size="sm"
            onClick={handleClearAllFilters}
            className="rounded-xl text-xs"
          >
            Reset Filters
          </MotionButton>
        </div>
      )}

      {/* Bottom CTA to View Complete Catalog */}
      <div className="mt-12 text-center">
        <Link
          href={activeCategoryFilter ? `/spaces?category=${encodeURIComponent(activeCategoryFilter)}` : "/spaces"}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#C8A07E]/40 text-xs sm:text-sm font-semibold text-white shadow-xl transition-all"
        >
          <span>Explore All 30+ Actual Workspaces Across India with Interactive Map</span>
          <ArrowRight className="w-4 h-4 text-[#C8A07E]" />
        </Link>
      </div>

      {/* Details Modal / Drawer Preview */}
      <AnimatePresence>
        {activeSpace && (
          <div
            onClick={handleCloseModal}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-3xl max-w-lg w-full p-6 space-y-5 border border-white/20 relative shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C8A07E]">
                    {activeSpace.category} • Verified Indian Location
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">{activeSpace.name}</h3>
                  <p className="text-xs text-[#B8B3A8] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6C8B7F]" />
                    <span>{activeSpace.address}, {activeSpace.city}{activeSpace.state ? `, ${activeSpace.state}` : ""}</span>
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  aria-label="Close dialog"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Direct Google Maps Navigation Link */}
              <div className="p-3.5 rounded-2xl bg-[#C8A07E]/10 border border-[#C8A07E]/25 text-xs text-[#EFECE6] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C8A07E] shrink-0" />
                  <span className="text-xs">Actual Street Coordinates in {activeSpace.city}</span>
                </div>
                <a
                  href={activeSpace.googleMapsUrl || `https://maps.google.com/?q=${activeSpace.coordinates.lat},${activeSpace.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#C8A07E] hover:underline bg-[#C8A07E]/20 px-2.5 py-1 rounded-lg"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="rounded-xl overflow-hidden h-48 w-full relative">
                <img src={activeSpace.imageUrl} alt={activeSpace.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                  {activeSpace.indicativePrice}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
                {spaceTagline(activeSpace)}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/10">
                <div className="p-2.5 rounded-lg bg-white/5">
                  <span className="text-[10px] text-[#746F66] block">Acoustic Level</span>
                  <span className="font-semibold text-white">{activeSpace.noiseLevel}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5">
                  <span className="text-[10px] text-[#746F66] block">Estimated Wi-Fi</span>
                  <span className="font-semibold text-white">~{activeSpace.wifiSpeed}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5">
                  <span className="text-[10px] text-[#746F66] block">Seat Capacity</span>
                  <span className="font-semibold text-white">~{activeSpace.seatingCapacity} Desks</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5">
                  <span className="text-[10px] text-[#746F66] block">Power Outlets</span>
                  <span className="font-semibold text-white">{activeSpace.powerOutlets}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={activeSpace.googleMapsUrl || `https://maps.google.com/?q=${activeSpace.coordinates.lat},${activeSpace.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-[#C8A07E] bg-white/5 hover:bg-white/10 border border-[#C8A07E]/30 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A07E]" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCloseModal}
                    className="px-3.5 py-2 rounded-xl text-xs font-medium text-[#B8B3A8] hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                  <MotionButton
                    variant="bronze"
                    size="default"
                    onClick={() => {
                      handleCloseModal();
                      setBookingSpace(activeSpace);
                    }}
                    className="text-xs rounded-xl"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 mr-1.5" />
                    Reserve a Desk
                  </MotionButton>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function spaceTagline(space: (typeof SAMPLE_STUDY_SPACES)[0]): string {
  return space.tagline || `${space.name} offers quiet desk arrangements and reliable connectivity.`;
}
