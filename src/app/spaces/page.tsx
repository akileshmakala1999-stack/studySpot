"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  LayoutGrid,
  Map as MapIcon,
  X,
  RotateCcw,
  Sparkles,
  ArrowUpDown,
  Filter,
  CheckCircle2,
  ChevronDown
} from "lucide-react";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { SAMPLE_STUDY_SPACES } from "@/lib/sample-data";
import { StudySpace, SpaceCategory, NoiseLevel } from "@/types";
import { SpaceCard } from "@/components/spaces/space-card";
import { SpacesFilterSidebar, SpacesFilterState } from "@/components/spaces/spaces-filter-sidebar";
import { SpacesMapView } from "@/components/spaces/spaces-map-view";
import { MotionButton } from "@/components/ui/button";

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

const ALL_LOCATIONS = [
  "All Locations in India",
  // All 28 States & UTs
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  // Key Hub Cities
  "Ahmedabad",
  "Amritsar",
  "Bengaluru",
  "Bhopal",
  "Bhubaneswar",
  "Chennai",
  "Dehradun",
  "Gurugram",
  "Guwahati",
  "Hyderabad",
  "Jaipur",
  "Kochi",
  "Kolkata",
  "Lucknow",
  "Mumbai",
  "New Delhi",
  "Panaji",
  "Patna",
  "Pune",
  "Raipur",
  "Ranchi",
  "Shimla",
  "Srinagar",
  "Thiruvananthapuram",
  "Visakhapatnam",
];

type SortOption = "highest-rated" | "price-low" | "price-high" | "capacity-high" | "quietest";
type ViewMode = "grid" | "split";

const NOISE_RANK: Record<string, number> = {
  Silent: 1,
  Quiet: 2,
  Moderate: 3,
  Energetic: 4,
  Lively: 4,
};

function ExploreSpacesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search and Location
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get("location") || "All Locations in India");
  const [sortOption, setSortOption] = useState<SortOption>((searchParams.get("sort") as SortOption) || "highest-rated");
  const [viewMode, setViewMode] = useState<ViewMode>((searchParams.get("view") as ViewMode) || "grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedMapSpaceId, setSelectedMapSpaceId] = useState<string | null>(null);

  // Filters State
  const [filters, setFilters] = useState<SpacesFilterState>(() => {
    const catParam = searchParams.get("category");
    const noiseParam = searchParams.get("noise");
    const minWifi = Number(searchParams.get("wifi")) || 0;
    const minPrice = Number(searchParams.get("minPrice")) || 0;
    const maxPrice = searchParams.get("maxPrice") !== null ? Number(searchParams.get("maxPrice")) : 500;
    const minCap = Number(searchParams.get("minCap")) || 0;
    const amenitiesParam = searchParams.get("amenities");

    return {
      categories: catParam ? (catParam.split(",") as SpaceCategory[]) : [],
      noiseLevels: noiseParam ? (noiseParam.split(",") as NoiseLevel[]) : [],
      minWifiSpeed: minWifi,
      minPrice,
      maxPrice,
      minCapacity: minCap,
      amenities: amenitiesParam ? amenitiesParam.split(",") : [],
    };
  });

  // Synchronize state with URL parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedLocation && selectedLocation !== "All Neighborhoods") params.set("location", selectedLocation);
    if (sortOption !== "highest-rated") params.set("sort", sortOption);
    if (viewMode !== "grid") params.set("view", viewMode);

    if (filters.categories.length > 0) params.set("category", filters.categories.join(","));
    if (filters.noiseLevels.length > 0) params.set("noise", filters.noiseLevels.join(","));
    if (filters.minWifiSpeed > 0) params.set("wifi", String(filters.minWifiSpeed));
    if (filters.minPrice > 0) params.set("minPrice", String(filters.minPrice));
    if (filters.maxPrice < 500) params.set("maxPrice", String(filters.maxPrice));
    if (filters.minCapacity > 0) params.set("minCap", String(filters.minCapacity));
    if (filters.amenities.length > 0) params.set("amenities", filters.amenities.join(","));

    const queryString = params.toString();
    const newUrl = queryString ? `/spaces?${queryString}` : "/spaces";
    window.history.replaceState(null, "", newUrl);
  }, [searchQuery, selectedLocation, sortOption, viewMode, filters]);

  // Handle Clear All Filters
  const handleClearAll = () => {
    setSearchQuery("");
    setSelectedLocation("All Locations in India");
    setFilters({
      categories: [],
      noiseLevels: [],
      minWifiSpeed: 0,
      minPrice: 0,
      maxPrice: 500,
      minCapacity: 0,
      amenities: [],
    });
  };

  // Filter & Sort Logic
  const filteredAndSortedSpaces = useMemo(() => {
    let result = [...SAMPLE_STUDY_SPACES];

    // 1. Keyword search (name, location, tagline, description)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.neighborhood.toLowerCase().includes(q) ||
          s.address.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q) ||
          (s.state && s.state.toLowerCase().includes(q)) ||
          s.tagline.toLowerCase().includes(q) ||
          (s.description && s.description.toLowerCase().includes(q))
      );
    }

    // 2. Location selection (City or State in India)
    if (
      selectedLocation &&
      selectedLocation !== "All Locations in India" &&
      selectedLocation !== "All Cities in India" &&
      selectedLocation !== "All Neighborhoods"
    ) {
      const loc = selectedLocation.toLowerCase().replace(" (goa)", "");
      result = result.filter(
        (s) =>
          s.city.toLowerCase().includes(loc) ||
          s.neighborhood.toLowerCase().includes(loc) ||
          (s.state && s.state.toLowerCase().includes(loc))
      );
    }

    // 3. Category filter
    if (filters.categories.length > 0) {
      result = result.filter((s) => filters.categories.includes(s.category));
    }

    // 4. Noise level filter
    if (filters.noiseLevels.length > 0) {
      result = result.filter((s) => filters.noiseLevels.includes(s.noiseLevel));
    }

    // 5. Minimum Wi-Fi speed
    if (filters.minWifiSpeed > 0) {
      result = result.filter((s) => s.wifiSpeedMbps >= filters.minWifiSpeed);
    }

    // 6. Price range
    result = result.filter(
      (s) => s.hourlyRate >= filters.minPrice && (filters.maxPrice >= 500 || s.hourlyRate <= filters.maxPrice)
    );

    // 7. Seating capacity
    if (filters.minCapacity > 0) {
      result = result.filter((s) => s.seatingCapacity >= filters.minCapacity);
    }

    // 8. Amenities (must match all selected amenities)
    if (filters.amenities.length > 0) {
      result = result.filter((s) => filters.amenities.every((a) => s.amenities.includes(a)));
    }

    // 9. Sorting
    result.sort((a, b) => {
      switch (sortOption) {
        case "highest-rated":
          return b.rating - a.rating;
        case "price-low":
          return a.hourlyRate - b.hourlyRate;
        case "price-high":
          return b.hourlyRate - a.hourlyRate;
        case "capacity-high":
          return b.seatingCapacity - a.seatingCapacity;
        case "quietest":
          return (NOISE_RANK[a.noiseLevel] || 3) - (NOISE_RANK[b.noiseLevel] || 3);
        default:
          return 0;
      }
    });

    return result;
  }, [searchQuery, selectedLocation, filters, sortOption]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedLocation !== "All Neighborhoods" ||
    filters.categories.length > 0 ||
    filters.noiseLevels.length > 0 ||
    filters.minWifiSpeed > 0 ||
    filters.minPrice > 0 ||
    filters.maxPrice < 500 ||
    filters.minCapacity > 0 ||
    filters.amenities.length > 0;

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] font-sans antialiased overflow-x-hidden selection:bg-[#C8A07E]/30 selection:text-white flex flex-col justify-between">
      {/* Floating Glass Navigation */}
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1">
        {/* Page Header */}
        <div className="space-y-3 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Verified Workspaces</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Explore Study Spaces
          </h1>
          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-2xl">
            Compare acoustic ratings, estimated Wi-Fi bandwidth, desk fees, and quiet study zones across all 28+ states and territories in India.
          </p>
        </div>

        {/* Search & Location Bar */}
        <div className="glass-card p-4 sm:p-5 rounded-3xl border border-white/10 shadow-2xl mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
            {/* Search Input */}
            <div className="lg:col-span-6 md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search spaces by name, keyword, or features..."
                className="glass-input w-full h-11 rounded-xl pl-10 pr-9 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#746F66] hover:text-white cursor-pointer"
                  aria-label="Clear search query"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Location Selector */}
            <div className="lg:col-span-4 md:col-span-4 relative">
              <MapPin className="w-4 h-4 text-[#6C8B7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="glass-input w-full h-11 py-0 leading-[44px] rounded-xl pl-10 pr-8 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E] appearance-none [appearance:none] [-webkit-appearance:none] cursor-pointer bg-zinc-950/90 select-none truncate"
                aria-label="Select location"
              >
                {ALL_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="bg-[#111614] text-white">
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#746F66] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Tablet & Mobile Filter Button */}
            <div className="lg:hidden md:col-span-2 col-span-1">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="w-full h-11 rounded-xl bg-white/5 border border-white/10 hover:border-[#C8A07E]/40 text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#C8A07E]" />
                <span>Filters {filters.categories.length > 0 && `(${filters.categories.length})`}</span>
              </button>
            </div>

            {/* View Mode & Reset Controls on Desktop */}
            <div className="hidden lg:flex lg:col-span-2 items-center justify-end gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-3 py-2 rounded-xl text-xs text-[#B8B3A8] hover:text-white hover:bg-white/5 border border-white/5 flex items-center gap-1 transition-colors cursor-pointer"
                  title="Clear all filters"
                >
                  <RotateCcw className="w-3 h-3 text-[#C8A07E]" /> Clear
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Badges Row */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-white/5 text-xs">
              <span className="text-[#746F66] text-[11px]">Active Filters:</span>

              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#C8A07E]">
                  Query: &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery("")} className="hover:text-white">✕</button>
                </span>
              )}

              {selectedLocation !== "All Neighborhoods" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#6C8B7F]">
                  Location: {selectedLocation}
                  <button onClick={() => setSelectedLocation("All Neighborhoods")} className="hover:text-white">✕</button>
                </span>
              )}

              {filters.categories.map((c) => (
                <span key={c} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C8A07E]/20 border border-[#C8A07E]/40 text-white">
                  {c}
                  <button
                    onClick={() =>
                      setFilters({ ...filters, categories: filters.categories.filter((x) => x !== c) })
                    }
                    className="hover:text-[#C8A07E]"
                  >
                    ✕
                  </button>
                </span>
              ))}

              {filters.noiseLevels.map((n) => (
                <span key={n} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6C8B7F]/20 border border-[#6C8B7F]/40 text-white">
                  {n}
                  <button
                    onClick={() =>
                      setFilters({ ...filters, noiseLevels: filters.noiseLevels.filter((x) => x !== n) })
                    }
                    className="hover:text-[#6C8B7F]"
                  >
                    ✕
                  </button>
                </span>
              ))}

              {filters.minWifiSpeed > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white">
                  Wi-Fi ≥ {filters.minWifiSpeed} Mbps
                  <button onClick={() => setFilters({ ...filters, minWifiSpeed: 0 })} className="hover:text-[#C8A07E]">✕</button>
                </span>
              )}

              {filters.maxPrice < 500 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white">
                  Price ≤ ₹{filters.maxPrice}
                  <button onClick={() => setFilters({ ...filters, maxPrice: 500 })} className="hover:text-[#C8A07E]">✕</button>
                </span>
              )}

              {filters.amenities.map((a) => (
                <span key={a} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B8B3A8]">
                  {a}
                  <button
                    onClick={() =>
                      setFilters({ ...filters, amenities: filters.amenities.filter((x) => x !== a) })
                    }
                    className="hover:text-white"
                  >
                    ✕
                  </button>
                </span>
              ))}

              <button
                type="button"
                onClick={handleClearAll}
                className="text-[11px] text-[#C8A07E] hover:underline ml-1"
              >
                Reset All
              </button>
            </div>
          )}
        </div>

        {/* Popular States of India Quick Filters */}
        <div className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[#C8A07E] font-semibold shrink-0 flex items-center gap-1.5 py-1">
            <Sparkles className="w-3.5 h-3.5 text-[#C8A07E]" /> Popular States:
          </span>
          <button
            type="button"
            onClick={() => setSelectedLocation("All Locations in India")}
            className={`px-3 py-1.5 rounded-xl shrink-0 border transition-all cursor-pointer font-medium ${
              selectedLocation === "All Locations in India"
                ? "bg-[#C8A07E] text-[#0B0F0E] font-bold border-[#C8A07E] shadow-sm shadow-[#C8A07E]/25"
                : "bg-white/5 text-[#B8B3A8] border-white/10 hover:border-[#C8A07E]/30 hover:text-white"
            }`}
          >
            All Locations
          </button>
          {POPULAR_STATE_OPTIONS.map((st) => {
            const isSelected = selectedLocation.toLowerCase().includes(st.name.toLowerCase());
            return (
              <button
                key={st.name}
                type="button"
                onClick={() => setSelectedLocation(st.name)}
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

        {/* Results Bar: Counter, Sort, and View Mode */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="text-xs sm:text-sm text-[#B8B3A8]">
            Showing <strong className="text-white">{filteredAndSortedSpaces.length}</strong> study space{filteredAndSortedSpaces.length === 1 ? "" : "s"}
          </div>

          <div className="flex items-center gap-3">
            {/* Sorting Dropdown */}
            <div className="relative flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C8A07E] absolute left-3 pointer-events-none" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label="Sort spaces"
                className="glass-input h-10 py-0 leading-[40px] rounded-xl pl-8 pr-7 text-xs text-white focus:outline-none focus:border-[#C8A07E] appearance-none [appearance:none] [-webkit-appearance:none] cursor-pointer bg-zinc-950/90 select-none"
              >
                <option value="highest-rated" className="bg-[#111614] text-white">Highest Rated</option>
                <option value="price-low" className="bg-[#111614] text-white">Lowest Price</option>
                <option value="price-high" className="bg-[#111614] text-white">Highest Price</option>
                <option value="capacity-high" className="bg-[#111614] text-white">Most Seating Capacity</option>
                <option value="quietest" className="bg-[#111614] text-white">Quietest Spaces</option>
              </select>
              <ChevronDown className="w-3 h-3 text-[#746F66] absolute right-2.5 pointer-events-none" />
            </div>

            {/* View Mode Toggles */}
            <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "grid" ? "bg-[#C8A07E] text-[#0B0F0E]" : "text-[#B8B3A8] hover:text-white"
                }`}
                title="Grid View"
                aria-label="Switch to grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("split")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === "split" ? "bg-[#C8A07E] text-[#0B0F0E]" : "text-[#B8B3A8] hover:text-white"
                }`}
                title="Split Map View"
                aria-label="Switch to split map view"
              >
                <MapIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filter Sidebar (3 cols on lg) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="glass-card p-5 rounded-3xl border border-white/10 shadow-xl max-h-[calc(100vh-140px)] overflow-y-auto">
              <SpacesFilterSidebar
                filters={filters}
                onChange={setFilters}
                onClearAll={handleClearAll}
                totalResults={filteredAndSortedSpaces.length}
              />
            </div>
          </aside>

          {/* Right Results Section (9 cols on lg) */}
          <section className="lg:col-span-9 w-full">
            {filteredAndSortedSpaces.length > 0 ? (
              viewMode === "grid" ? (
                /* GRID VIEW */
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAndSortedSpaces.map((space) => (
                    <SpaceCard key={space.id} space={space} />
                  ))}
                </div>
              ) : (
                /* SPLIT VIEW (List + Sticky Map) */
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  <div className="xl:col-span-6 space-y-5">
                    {filteredAndSortedSpaces.map((space) => (
                      <SpaceCard
                        key={space.id}
                        space={space}
                        isCompact
                        isSelectedOnMap={selectedMapSpaceId === space.id}
                        onSelectOnMap={() => setSelectedMapSpaceId(space.id)}
                      />
                    ))}
                  </div>

                  <div className="xl:col-span-6 xl:sticky xl:top-28">
                    <SpacesMapView
                      spaces={filteredAndSortedSpaces}
                      selectedSpaceId={selectedMapSpaceId}
                      onSelectSpace={(id) => setSelectedMapSpaceId(id)}
                    />
                  </div>
                </div>
              )
            ) : (
              /* EMPTY RESULTS STATE */
              <div className="glass-card p-10 sm:p-14 text-center rounded-3xl border border-white/10 space-y-4 max-w-lg mx-auto">
                <div className="w-14 h-14 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto">
                  <Search className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white">No Matching Study Spaces Found</h3>
                <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
                  We could not find any sample spaces matching all your selected criteria. Try removing some filters or clearing your search query.
                </p>
                <div className="pt-2">
                  <MotionButton
                    variant="bronze"
                    size="default"
                    onClick={handleClearAll}
                    className="rounded-xl text-xs font-semibold"
                  >
                    <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                    Reset All Filters
                  </MotionButton>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Mobile Slide-Over Filters Drawer */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <div
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-md lg:hidden flex justify-end"
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Filter Options"
                className="w-full max-w-sm h-full bg-[#0E1312] border-l border-white/15 p-6 overflow-y-auto shadow-2xl"
              >
                <SpacesFilterSidebar
                  filters={filters}
                  onChange={setFilters}
                  onClearAll={handleClearAll}
                  totalResults={filteredAndSortedSpaces.length}
                  isMobileDrawer
                  onCloseMobile={() => setMobileFiltersOpen(false)}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function ExploreSpacesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-[#C8A07E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#B8B3A8]">Loading Study Spaces...</p>
          </div>
        </div>
      }
    >
      <ExploreSpacesContent />
    </Suspense>
  );
}
