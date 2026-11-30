"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Star, ArrowRight, Volume2, Sparkles, X, ExternalLink } from "lucide-react";
import { StudySpace } from "@/types";
import { Badge } from "@/components/ui/badge";

interface SpacesMapViewProps {
  spaces: StudySpace[];
  selectedSpaceId: string | null;
  onSelectSpace: (spaceId: string) => void;
}

// Calculate pin position on the stylized India map canvas based on real geographic coordinates
function getPinPosition(space: StudySpace): { top: string; left: string } {
  // India geographic bounding box:
  // Latitude: ~8.0° N (South) to ~29.5° N (North)
  // Longitude: ~72.0° E (West) to ~89.0° E (East)
  const minLat = 8.0;
  const maxLat = 29.5;
  const minLng = 72.0;
  const maxLng = 89.0;

  const latRatio = Math.max(0, Math.min(1, (space.coordinates.lat - minLat) / (maxLat - minLat)));
  const lngRatio = Math.max(0, Math.min(1, (space.coordinates.lng - minLng) / (maxLng - minLng)));

  // Top (North = 15%, South = 85%)
  const top = 85 - latRatio * 70;
  // Left (West = 15%, East = 85%)
  const left = 15 + lngRatio * 70;

  return { top: `${top.toFixed(1)}%`, left: `${left.toFixed(1)}%` };
}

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
          {/* Main Highway & Transit Curves across India */}
          <path
            d="M 150 150 Q 300 350 450 650 T 800 850"
            fill="none"
            stroke="#6C8B7F"
            strokeWidth="3.5"
            opacity="0.35"
          />
          <path
            d="M 220 200 Q 420 380 620 600"
            fill="none"
            stroke="#C8A07E"
            strokeWidth="2.5"
            opacity="0.3"
          />
          <path
            d="M 650 100 Q 580 400 350 750"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            opacity="0.18"
          />
          {/* Geographic Center Rings */}
          <circle cx="50%" cy="45%" r="30%" fill="none" stroke="rgba(200,160,126,0.12)" strokeDasharray="6,6" strokeWidth="2" />
        </svg>
      </div>

      {/* Top Floating Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs">
          <Navigation className="w-3.5 h-3.5 text-[#C8A07E]" />
          <span className="text-white font-medium">Pan-India Study Network</span>
          <span className="text-[10px] text-[#746F66]">| {spaces.length} Real Locations</span>
        </div>

        <Badge variant="sage" className="bg-black/60 backdrop-blur-md text-[10px]">
          Actual Indian Coordinates
        </Badge>
      </div>

      {/* Interactive Map Pins */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {spaces.map((space) => {
          const coords = getPinPosition(space);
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
                  {space.name} ({space.city})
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
                  <span className="truncate">{activeSpace.address}, {activeSpace.city}{activeSpace.state ? `, ${activeSpace.state}` : ""}</span>
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
                <a
                  href={activeSpace.googleMapsUrl || `https://maps.google.com/?q=${activeSpace.coordinates.lat},${activeSpace.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C8A07E] font-medium hover:underline inline-flex items-center gap-1"
                >
                  <MapPin className="w-3 h-3 text-[#C8A07E]" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                </a>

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
