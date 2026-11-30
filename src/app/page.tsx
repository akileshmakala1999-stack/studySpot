"use client";

import React, { useState } from "react";
import { useApp } from "@/context/app-context";
import { Navbar } from "@/components/home/navbar";
import { Hero } from "@/components/home/hero";
import { MoodSelector } from "@/components/home/mood-selector";
import { FeaturedSpaces } from "@/components/home/featured-spaces";
import { CategoryGrid } from "@/components/home/category-grid";
import { MapPreview } from "@/components/home/map-preview";
import { HowItWorks } from "@/components/home/how-it-works";
import { Footer } from "@/components/home/footer";
import { STUDY_MOODS } from "@/lib/sample-data";
import { SpaceCategory } from "@/types";

export default function HomePage() {
  const { setActiveCategoryFilter } = useApp();

  const [filterCriteria, setFilterCriteria] = useState<{
    location?: string;
    category?: string;
    budget?: string;
    moodId?: string;
  } | null>(null);

  const [activeFilterSummary, setActiveFilterSummary] = useState<string | null>(null);
  const [selectedModalSpaceId, setSelectedModalSpaceId] = useState<string | null>(null);

  const handleSearchFilter = (filters: { location: string; category: string; budget: string }) => {
    setFilterCriteria({
      location: filters.location,
      category: filters.category,
      budget: filters.budget,
    });

    const parts = [];
    if (filters.location.trim()) parts.push(`"${filters.location.trim()}"`);
    if (filters.category && filters.category !== "all") parts.push(filters.category);
    if (filters.budget && filters.budget !== "all") parts.push(filters.budget);

    setActiveFilterSummary(
      parts.length > 0
        ? `Active Filter: ${parts.join(" • ")}`
        : "Showing all sample spaces"
    );
  };

  const handleMoodSelect = (moodId: string) => {
    const moodObj = STUDY_MOODS.find((m) => m.id === moodId);
    if (moodObj) {
      setFilterCriteria({
        moodId,
        category: moodObj.recommendedCategory,
      });
      setActiveFilterSummary(`Mood: ${moodObj.label} (${moodObj.recommendedCategory})`);
    }

    const target = document.getElementById("featured");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResetFilters = () => {
    setFilterCriteria(null);
    setActiveFilterSummary(null);
    setActiveCategoryFilter(null);
  };

  const handleOpenSpaceDetails = (spaceId: string) => {
    setSelectedModalSpaceId(spaceId);
  };

  const handleCategoryGridSelect = (category: SpaceCategory | null) => {
    if (category) {
      setActiveFilterSummary(`Category: ${category}`);
    } else {
      setActiveFilterSummary(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] font-sans antialiased overflow-x-hidden selection:bg-[#C8A07E]/30 selection:text-white">
      {/* Floating Glass Navigation with Demo Auth & Saved Hub */}
      <Navbar />

      {/* Main Page Flow */}
      <main>
        {/* Cinematic Hero & Smart Search Panel */}
        <Hero
          onSearchFilter={handleSearchFilter}
          activeFilterSummary={activeFilterSummary}
          onResetFilters={handleResetFilters}
        />

        {/* Study Mood Selection */}
        <MoodSelector onSelectMood={handleMoodSelect} />

        {/* Featured Study Spaces with Dynamic Filtering, Favorites & Modal */}
        <FeaturedSpaces
          filterCriteria={filterCriteria}
          onResetFilter={handleResetFilters}
          selectedModalSpaceId={selectedModalSpaceId}
          onCloseModal={() => setSelectedModalSpaceId(null)}
        />

        {/* Explore By Category with Interactive Filter Binding */}
        <CategoryGrid onCategorySelect={handleCategoryGridSelect} />

        {/* Map Discovery Preview */}
        <MapPreview onOpenSpaceDetails={handleOpenSpaceDetails} />

        {/* How It Works */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
