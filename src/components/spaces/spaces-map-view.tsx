"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Star, ArrowRight, Volume2, Sparkles, X } from "lucide-react";
import { StudySpace } from "@/types";
import { Badge } from "@/components/ui/badge";

interface SpacesMapViewProps {
  spaces: StudySpace[];
  selectedSpaceId: string | null;
  onSelectSpace: (spaceId: string) => void;
}

// Visual pin positions relative to Hyderabad city map canvas (in %)
const PIN_COORDINATE_MAP: Record<string, { top: string; left: string }> = {
  "space-1": { top: "68%", left: "52%" }, // Old City (Afzal Gunj)
  "space-2": { top: "45%", left: "38%" }, // Banjara Hills
  "space-3": { top: "38%", left: "28%" }, // Jubilee Hills
  "space-4": { top: "28%", left: "68%" }, // Madhapur / Hitech City
  "space-5": { top: "40%", left: "54%" }, // Begumpet
  "space-6": { top: "22%", left: "78%" }, // Gachibowli
  "space-7": { top: "34%", left: "32%" }, // Jubilee Hills Roastery
  "space-8": { top: "32%", left: "62%" }, // Madhapur Civic Center
};

export function SpacesMapView({
  spaces,
  selectedSpaceId,
  onSelectSpace,
}: SpacesMapViewProps) {
  const activeSpace = spaces.find((s) => s.id === selectedSpaceId) || (spaces.length > 0 ? spaces[0] : null);

  return (
    <div className="glass-strong rounded-3xl overflow-hidden border border-white/10 relative h-[560px] lg:h-[calc(100vh-140px)] sticky top-24 shadow-2xl flex flex-col justify-between p-4 sm:p-6 bg-[#0E1412]">
      {/* Background Cartographic Vector Grid & Roads */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="spaces-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#spaces-grid)" />
          {/* Main Ring Road Curves */}
          <path
            d="M 0 350 Q 250 200 500 280 T 1000 220"
            fill="none"
            stroke="#6C8B7F"
            strokeWidth="3.5"
            opacity="0.35"
          />
          <path
            d="M 220 0 Q 320 300 420 700"
            fill="none"
            stroke="#C8A07E"
            strokeWidth="2.5"
            opacity="0.3"
          />
          <path
            d="M 650 0 Q 580 280 820 600"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            opacity="0.18"
          />
          {/* Outer Loop */}
          <circle cx="50%" cy="50%" r="35%" fill="none" stroke="rgba(200,160,126,0.12)" strokeDasharray="6,6" strokeWidth="2" />
        </svg>
      </div>

      {/* Top Floating Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs">
          <Navigation className="w-3.5 h-3.5 text-[#C8A07E]" />
          <span className="text-white font-medium">Hyderabad Region</span>
          <span className="text-[10px] text-[#746F66]">| {spaces.length} Visible Spots</span>
        </div>

        <Badge variant="sage" className="bg-black/60 backdrop-blur-md text-[10px]">
          Static Demonstration Map
        </Badge>
      </div>

      {/* Interactive Map Pins */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {spaces.map((space) => {
          const coords = PIN_COORDINATE_MAP[space.id] || { top: "50%", left: "50%" };
          const isSelected = selectedSpaceId === space.id;

          return (
            <div
              key={space.id}
              style={{ top: coords.top, left: coords.left }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            >
              <button
                type="button"
                onClick={() => onSelectSpace(space.id)}
                className={`group relative flex items-center justify-center cursor-pointer transition-transform ${
                  isSelected ? "scale-125 z-30" : "scale-100 hover:scale-110 z-10"
                }`}
                aria-label={`Select ${space.name}`}
              >
                {/* Ping ring for active pin */}
                {isSelected && (
                  <span className="absolute w-8 h-8 rounded-full bg-[#C8A07E]/30 animate-ping" />
                )}

                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-colors border ${
                    isSelected
                      ? "bg-[#C8A07E] text-[#0B0F0E] border-white shadow-[0_0_20px_rgba(200,160,126,0.7)]"
                      : "bg-[#111614] text-[#C8A07E] border-white/20 hover:border-[#C8A07E]"
                  }`}
                >
                  <MapPin className="w-4 h-4 fill-current" />
                </div>

                {/* Marker Tooltip label */}
                <div
                  className={`absolute bottom-full mb-1.5 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-semibold transition-opacity duration-200 pointer-events-none ${
                    isSelected
                      ? "opacity-100 bg-[#C8A07E] text-[#0B0F0E] shadow-md"
                      : "opacity-0 group-hover:opacity-100 bg-black/85 text-white border border-white/10"
                  }`}
                >
                  {space.name}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Floating Preview Card */}
      <div className="relative z-10 max-w-sm w-full">
        <AnimatePresence mode="wait">
          {activeSpace && (
            <motion.div
              key={activeSpace.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="glass-card p-4 border border-[#C8A07E]/40 shadow-2xl bg-[#0B0F0E]/95 backdrop-blur-xl rounded-2xl space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Badge variant="bronze" className="text-[10px]">
                    {activeSpace.category}
                  </Badge>
                  <span className="text-[11px] text-[#6C8B7F] font-semibold">
                    {activeSpace.hourlyRate > 0 ? `₹${activeSpace.hourlyRate} / hr` : "Free Admission"}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#C8A07E]">
                  <Star className="w-3 h-3 fill-[#C8A07E]" />
                  <span>{activeSpace.rating.toFixed(1)}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-sm text-white line-clamp-1">{activeSpace.name}</h4>
                <p className="text-xs text-[#B8B3A8] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#6C8B7F] shrink-0" />
                  <span className="truncate">{activeSpace.address}, {activeSpace.neighborhood}</span>
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <span className="text-[#B8B3A8] text-[11px]">
                  ~{activeSpace.wifiSpeed} • {activeSpace.noiseLevel}
                </span>
                <Link
                  href={`/spaces/${activeSpace.id}`}
                  className="text-[#C8A07E] font-medium hover:underline flex items-center gap-1 text-xs cursor-pointer"
                >
                  View Details <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
