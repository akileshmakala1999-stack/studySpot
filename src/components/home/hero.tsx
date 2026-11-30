"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, MapPin, Building2, Wallet, Sparkles, SlidersHorizontal, ChevronDown } from "lucide-react";
import { MotionButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fadeInUpVariants, staggerContainerVariants } from "@/lib/animations";

interface HeroProps {
  onSearchFilter?: (filters: { location: string; category: string; budget: string }) => void;
  activeFilterSummary?: string | null;
  onResetFilters?: () => void;
}

export function Hero({ onSearchFilter, activeFilterSummary, onResetFilters }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [location, setLocation] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchFilter) {
      onSearchFilter({ location, category: selectedType, budget: selectedBudget });
    }

    const target = document.getElementById("featured");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTagClick = (loc: string) => {
    setLocation(loc);
    if (onSearchFilter) {
      onSearchFilter({ location: loc, category: selectedType, budget: selectedBudget });
    }
    const target = document.getElementById("featured");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden">
      {/* Cinematic Background Architectural Library Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity scale-100"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=2400&q=80')",
        }}
      />

      {/* Atmospheric Ambient Lighting Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-32 left-1/3 w-[600px] h-[600px] rounded-full bg-[#C8A07E]/15 blur-[160px]" />
        <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-[#6C8B7F]/10 blur-[150px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F0E]/80 via-[#0B0F0E]/90 to-[#0B0F0E]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-8 sm:space-y-10">
        {/* Top Tagline Pill */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C8A07E]/10 border border-[#C8A07E]/30 text-[#C8A07E] text-xs sm:text-sm font-medium tracking-wide shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#C8A07E]" />
          <span>Curated Smart Study Spaces & Workspaces</span>
        </motion.div>

        {/* Hero Headings */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 max-w-4xl mx-auto"
        >
          <motion.h1
            variants={fadeInUpVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.1] break-words"
          >
            Find Your Perfect Space <br className="hidden sm:inline" />
            <span className="text-[#C8A07E]">to Focus.</span>
          </motion.h1>

          <motion.p
            variants={fadeInUpVariants}
            className="text-base sm:text-xl text-[#B8B3A8] max-w-2xl mx-auto leading-relaxed"
          >
            Discover inspiring cafés, peaceful libraries and productive workspaces around you.
          </motion.p>
        </motion.div>

        {/* ==================================================================
            SMART SEARCH PANEL (Adjusted column widths & zero text truncation)
           ================================================================== */}
        <motion.div
          id="smart-search"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto w-full"
        >
          <div className="glass-strong rounded-3xl p-4 sm:p-6 shadow-2xl border border-white/10 relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10 text-xs">
              <div className="flex items-center gap-2 text-[#C8A07E] font-medium">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Smart Space Finder</span>
              </div>
              <Badge variant="glass" className="text-[11px] text-[#B8B3A8]">
                Sample Demo Search
              </Badge>
            </div>

            <form
              onSubmit={handleSearch}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 items-end"
            >
              {/* Location Input: 4 cols on lg */}
              <div className="sm:col-span-2 lg:col-span-4 relative text-left">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B3A8] mb-1.5 ml-1">
                  Location
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-[#C8A07E] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search Indian cities, landmarks or areas (e.g. Connaught Place, Bandra, Koramangala)..."
                    className="glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm placeholder:text-[#746F66] text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A07E]"
                  />
                </div>
              </div>

              {/* Space Type Selector: 3 cols on lg */}
              <div className="sm:col-span-1 lg:col-span-3 text-left">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B3A8] mb-1.5 ml-1">
                  Space Type
                </label>
                <div className="relative flex items-center">
                  <Building2 className="w-4 h-4 text-[#6C8B7F] absolute left-3.5 pointer-events-none" />
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    aria-label="Filter by space type"
                    className="glass-input w-full h-12 py-0 leading-[48px] rounded-xl pl-10 pr-9 text-xs sm:text-sm text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90 text-left select-none"
                  >
                    <option value="all" className="bg-[#111614] text-white">All Spaces</option>
                    <option value="Library" className="bg-[#111614] text-white">Quiet Libraries</option>
                    <option value="Café" className="bg-[#111614] text-white">Study Cafés</option>
                    <option value="Coworking" className="bg-[#111614] text-white">Coworking Desks</option>
                    <option value="Public Lounge" className="bg-[#111614] text-white">Public Lounges</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#746F66] absolute right-3 pointer-events-none" />
                </div>
              </div>

              {/* Budget Selector: 3 cols on lg (Spacious, will NOT truncate "Any Budget") */}
              <div className="sm:col-span-1 lg:col-span-3 text-left">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B3A8] mb-1.5 ml-1">
                  Budget
                </label>
                <div className="relative flex items-center">
                  <Wallet className="w-4 h-4 text-[#C8A07E] absolute left-3.5 pointer-events-none" />
                  <select
                    value={selectedBudget}
                    onChange={(e) => setSelectedBudget(e.target.value)}
                    aria-label="Filter by budget"
                    className="glass-input w-full h-12 py-0 leading-[48px] rounded-xl pl-10 pr-9 text-xs sm:text-sm text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8A07E] appearance-none cursor-pointer bg-zinc-950/90 truncate text-left select-none"
                  >
                    <option value="all" className="bg-[#111614] text-white">Any Budget</option>
                    <option value="Free" className="bg-[#111614] text-white">Free Admission</option>
                    <option value="Budget" className="bg-[#111614] text-white">Budget (Under ₹200)</option>
                    <option value="Moderate" className="bg-[#111614] text-white">Moderate (₹200 - ₹400)</option>
                    <option value="Premium" className="bg-[#111614] text-white">Premium Flex Pass</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#746F66] absolute right-3 pointer-events-none" />
                </div>
              </div>

              {/* Submit Button: 2 cols on lg */}
              <div className="sm:col-span-2 lg:col-span-2 w-full">
                <MotionButton
                  variant="bronze"
                  size="default"
                  type="submit"
                  className="w-full h-12 rounded-xl text-sm font-semibold justify-center shadow-lg cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span>Search</span>
                </MotionButton>
              </div>
            </form>

            {/* Active Filter Summary Feedback */}
            {activeFilterSummary && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3.5 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs"
              >
                <span className="text-[#C8A07E]">{activeFilterSummary}</span>
                {onResetFilters && (
                  <button
                    onClick={onResetFilters}
                    className="text-xs text-[#B8B3A8] hover:text-white underline cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Quick Location Suggestion Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs text-[#B8B3A8]">
          <span className="text-[#746F66]">Popular Hubs in India:</span>
          {["New Delhi", "Mumbai", "Bengaluru", "Kolkata", "Chennai", "Hyderabad", "Pune"].map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => handleTagClick(loc)}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-[#C8A07E]/20 hover:text-white border border-white/5 hover:border-[#C8A07E]/40 transition-colors cursor-pointer"
            >
              {loc}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
