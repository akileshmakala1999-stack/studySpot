"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Check, RotateCcw } from "lucide-react";
import { SPACE_CATEGORIES } from "@/lib/sample-data";
import { springResponsive } from "@/lib/animations";
import { SpaceCategory } from "@/types";
import { useApp } from "@/context/app-context";

const CATEGORY_MAP: Record<string, SpaceCategory> = {
  "cat-libraries": "Library",
  "cat-cafes": "Café",
  "cat-coworking": "Coworking",
  "cat-public": "Public Lounge",
};

interface CategoryGridProps {
  onCategorySelect?: (category: SpaceCategory | null) => void;
  activeCategory?: SpaceCategory | null;
}

export function CategoryGrid({ onCategorySelect, activeCategory }: CategoryGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const { activeCategoryFilter, setActiveCategoryFilter } = useApp();

  const currentCategory = activeCategory !== undefined ? activeCategory : activeCategoryFilter;

  const handleSelect = (catId: string) => {
    const targetCategory = CATEGORY_MAP[catId];
    const newCategory = currentCategory === targetCategory ? null : targetCategory;

    setActiveCategoryFilter(newCategory);
    if (onCategorySelect) {
      onCategorySelect(newCategory);
    }

    const target = document.getElementById("featured");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleClear = () => {
    setActiveCategoryFilter(null);
    if (onCategorySelect) {
      onCategorySelect(null);
    }
  };

  return (
    <section id="categories" className="py-12 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-24">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <Compass className="w-3.5 h-3.5" />
          <span>Curated Ecosystem</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
          Explore by Space Category
        </h2>
        <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl mx-auto">
          Tailored environments categorized to suit independent research, laptop work, and team meetings.
        </p>

        {currentCategory && (
          <div className="inline-flex items-center gap-2 pt-2">
            <span className="text-xs text-[#EFECE6] bg-[#C8A07E]/20 border border-[#C8A07E]/40 px-3.5 py-1.5 rounded-full font-medium">
              Filtered by: <strong className="text-[#C8A07E]">{currentCategory}</strong>
            </span>
            <button
              type="button"
              onClick={handleClear}
              className="text-xs text-[#B8B3A8] hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-[#C8A07E]" />
              Clear Filter
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SPACE_CATEGORIES.map((cat) => {
          const mappedCategory = CATEGORY_MAP[cat.id];
          const isSelected = currentCategory === mappedCategory;

          return (
            <motion.div
              key={cat.id}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -5, scale: 1.015, transition: springResponsive }
              }
              onClick={() => handleSelect(cat.id)}
              className={`group relative h-80 rounded-3xl overflow-hidden cursor-pointer border shadow-xl bg-zinc-900 transition-all duration-300 ${
                isSelected
                  ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/60 shadow-[0_0_25px_rgba(200,160,126,0.35)]"
                  : "border-white/10 hover:border-[#C8A07E]/50"
              }`}
            >
              {/* Background Image */}
              <img
                src={cat.imageUrl}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Dark Scrim Overlays */}
              <div
                className={`absolute inset-0 transition-colors ${
                  isSelected
                    ? "bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/70 to-[#C8A07E]/10"
                    : "bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/60 to-black/20 group-hover:via-[#0B0F0E]/40"
                }`}
              />

              {/* Card Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md border ${
                      isSelected
                        ? "bg-[#C8A07E] text-[#0B0F0E] border-[#C8A07E]"
                        : "bg-black/60 border-white/10 text-[#C8A07E]"
                    }`}
                  >
                    {isSelected ? "Active Filter • Places Below ↓" : cat.countLabel}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
                      isSelected
                        ? "bg-[#C8A07E] text-[#0B0F0E]"
                        : "bg-white/10 text-white group-hover:bg-[#C8A07E] group-hover:text-[#0B0F0E]"
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4 font-bold" /> : <ArrowUpRight className="w-4 h-4" />}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3
                    className={`text-xl font-bold transition-colors ${
                      isSelected ? "text-[#C8A07E]" : "text-white group-hover:text-[#C8A07E]"
                    }`}
                  >
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#B8B3A8] leading-relaxed line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
