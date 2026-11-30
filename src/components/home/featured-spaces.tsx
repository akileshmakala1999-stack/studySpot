"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { Sparkles, RotateCcw, ArrowRight, Info, CalendarCheck } from "lucide-react";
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

  // Combined filter: both search criteria and global category filter
  const filteredSpaces = SAMPLE_STUDY_SPACES.filter((space) => {
    // Global Category Filter from CategoryGrid / Tabs
    if (activeCategoryFilter && space.category !== activeCategoryFilter) {
      return false;
    }

    if (!filterCriteria) return true;

    // Location filter
    if (filterCriteria.location && filterCriteria.location.trim()) {
      const q = filterCriteria.location.toLowerCase().trim();
      const matchLoc =
        space.address.toLowerCase().includes(q) ||
        space.neighborhood.toLowerCase().includes(q) ||
        space.city.toLowerCase().includes(q) ||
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

  const handleClearAllFilters = () => {
    setActiveCategoryFilter(null);
    if (onResetFilter) onResetFilter();
  };

  const hasAnyFilter = !!filterCriteria || !!activeCategoryFilter;
  const activeSpace = SAMPLE_STUDY_SPACES.find((s) => s.id === activeModalId);

  return (
    <section id="featured" className="py-12 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-28">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Sample Profiles</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Featured Study Spaces
          </h2>
          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl">
            Sample profiles illustrating acoustic levels, estimated seating, and connectivity metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeCategoryFilter && (
            <span className="text-xs text-[#EFECE6] bg-[#C8A07E]/20 border border-[#C8A07E]/40 px-3 py-1.5 rounded-xl font-medium">
              Category: <strong className="text-[#C8A07E]">{activeCategoryFilter}</strong>
            </span>
          )}

          <Link
            href="/spaces"
            className="text-xs text-[#C8A07E] hover:underline bg-[#C8A07E]/10 hover:bg-[#C8A07E]/20 px-3 py-1.5 rounded-xl border border-[#C8A07E]/30 inline-flex items-center gap-1 font-semibold transition-colors"
          >
            Explore All 8 Spaces <ArrowRight className="w-3 h-3" />
          </Link>

          {hasAnyFilter && (
            <button
              onClick={handleClearAllFilters}
              className="inline-flex items-center gap-1.5 text-xs text-[#C8A07E] hover:underline bg-white/5 px-3 py-1.5 rounded-xl border border-[#C8A07E]/30 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Cards Grid or Empty Filter Result */}
      {filteredSpaces.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredSpaces.slice(0, 4).map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      ) : (
        /* Empty Filter State */
        <div className="glass-card p-10 text-center rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Matching Demo Spaces</h3>
          <p className="text-xs text-[#B8B3A8] leading-relaxed">
            No sample spaces currently match all of your selected criteria. Reset filters to view all curated demonstration spaces.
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
          href="/spaces"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#C8A07E]/40 text-xs sm:text-sm font-semibold text-white shadow-xl transition-all"
        >
          <span>View All Workspaces with Advanced Filters & Map</span>
          <ArrowRight className="w-4 h-4 text-[#C8A07E]" />
        </Link>
      </div>

      {/* Details Modal / Drawer Preview (Rendered at z-[70] so it overlays the z-40 navbar cleanly) */}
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
                    {activeSpace.category} • Demonstration Profile
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">{activeSpace.name}</h3>
                  <p className="text-xs text-[#B8B3A8]">{activeSpace.address}, {activeSpace.city}</p>
                </div>
                <button
                  onClick={handleCloseModal}
                  aria-label="Close dialog"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Demo Notice Banner */}
              <div className="p-3 rounded-xl bg-[#C8A07E]/10 border border-[#C8A07E]/20 text-[11px] text-[#C8A07E] flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Notice: This is a demonstration profile created for the StudySpot prototype. Live telemetry, real-time availability, and verified reviews are simulated.
                </span>
              </div>

              <div className="rounded-xl overflow-hidden h-44 w-full relative">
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

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-[#B8B3A8] hover:text-white cursor-pointer"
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
                  Reserve a Desk (Demo)
                </MotionButton>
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
