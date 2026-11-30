"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Navigation, Compass, ExternalLink, ArrowRight } from "lucide-react";
import { SAMPLE_STUDY_SPACES } from "@/lib/sample-data";
import { MotionButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MapPreviewProps {
  onOpenSpaceDetails?: (spaceId: string) => void;
}

export function MapPreview({ onOpenSpaceDetails }: MapPreviewProps) {
  const [activePinId, setActivePinId] = useState<string>("space-1");
  const shouldReduceMotion = useReducedMotion();

  const activeSpace = SAMPLE_STUDY_SPACES.find((s) => s.id === activePinId) || SAMPLE_STUDY_SPACES[0];

  // Visual layout percentages representing coordinates on the preview canvas
  const pinPositions: Record<string, { top: string; left: string }> = {
    "space-1": { top: "62%", left: "48%" },
    "space-2": { top: "42%", left: "36%" },
    "space-3": { top: "34%", left: "28%" },
    "space-4": { top: "25%", left: "68%" },
  };

  const handleCardClick = () => {
    if (onOpenSpaceDetails) {
      onOpenSpaceDetails(activeSpace.id);
    } else {
      const target = document.getElementById("featured");
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="map-discovery" className="py-12 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-28">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#6C8B7F]">
            <Compass className="w-3.5 h-3.5" />
            <span>Geographic Discovery</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Explore Study Spaces Around You
          </h2>
          <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl">
            Locate spots in your city by neighborhood, travel radius, and transit connectivity.
          </p>
        </div>

        <MotionButton
          variant="glass"
          size="default"
          onClick={() => {
            const el = document.getElementById("featured");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="rounded-xl self-start md:self-auto text-xs sm:text-sm"
        >
          Explore All Locations <ArrowRight className="w-4 h-4 ml-1" />
        </MotionButton>
      </div>

      {/* Styled Interactive Map Container */}
      <div className="glass-strong rounded-3xl overflow-hidden border border-white/10 relative h-[480px] sm:h-[520px] shadow-2xl flex flex-col justify-between p-4 sm:p-6 bg-[#0E1412]">
        {/* Cartographic Abstract Vector Grid & Roads Background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path
              d="M 0 350 Q 250 200 500 280 T 1000 220"
              fill="none"
              stroke="#6C8B7F"
              strokeWidth="4"
              opacity="0.3"
            />
            <path
              d="M 200 0 Q 300 300 400 600"
              fill="none"
              stroke="#C8A07E"
              strokeWidth="2.5"
              opacity="0.25"
            />
            <path
              d="M 600 0 Q 550 250 800 500"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              opacity="0.15"
            />
          </svg>
        </div>

        {/* Top Floating Map Controls */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-xs">
            <Navigation className="w-3.5 h-3.5 text-[#C8A07E]" />
            <span className="text-white font-medium">Hyderabad Demo Region</span>
            <span className="text-[10px] text-[#746F66]">| Interactive Preview</span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="sage" className="bg-black/60 backdrop-blur-md text-[10px]">
              Demonstration Map • Ready for Google Maps SDK
            </Badge>
          </div>
        </div>

        {/* Interactive Location Markers on Map */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {SAMPLE_STUDY_SPACES.map((space) => {
            const pos = pinPositions[space.id] || { top: "50%", left: "50%" };
            const isActive = activePinId === space.id;

            return (
              <div
                key={space.id}
                style={{ top: pos.top, left: pos.left }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
              >
                <button
                  onClick={() => setActivePinId(space.id)}
                  className={`group relative flex items-center justify-center cursor-pointer transition-transform ${
                    isActive ? "scale-125 z-20" : "scale-100 hover:scale-110 z-10"
                  }`}
                  aria-label={`Select ${space.name}`}
                >
                  {/* Ping Animation Ring */}
                  {isActive && (
                    <span className="absolute w-8 h-8 rounded-full bg-[#C8A07E]/30 animate-ping" />
                  )}

                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-colors border ${
                      isActive
                        ? "bg-[#C8A07E] text-[#0B0F0E] border-white shadow-[0_0_20px_rgba(200,160,126,0.6)]"
                        : "bg-[#111614] text-[#C8A07E] border-white/20 hover:border-[#C8A07E]"
                    }`}
                  >
                    <MapPin className="w-4 h-4 fill-current" />
                  </div>

                  {/* Marker Tooltip label */}
                  <div
                    className={`absolute bottom-full mb-1.5 whitespace-nowrap px-2.5 py-1 rounded-md text-[11px] font-semibold transition-opacity duration-200 pointer-events-none ${
                      isActive
                        ? "opacity-100 bg-[#C8A07E] text-[#0B0F0E] shadow-md"
                        : "opacity-0 group-hover:opacity-100 bg-black/80 text-white border border-white/10"
                    }`}
                  >
                    {space.name}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Floating Card Preview for Selected Pin */}
        <div className="relative z-10 max-w-sm w-full">
          <motion.div
            key={activeSpace.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 border border-[#C8A07E]/40 shadow-2xl bg-[#0B0F0E]/90 backdrop-blur-xl rounded-2xl space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <Badge variant="bronze" className="text-[10px]">
                {activeSpace.category}
              </Badge>
              <span className="text-[11px] font-semibold text-white">
                {activeSpace.indicativePrice}
              </span>
            </div>

            <div>
              <h4 className="font-bold text-sm text-white">{activeSpace.name}</h4>
              <p className="text-xs text-[#B8B3A8] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#6C8B7F]" />
                {activeSpace.address}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <span className="text-[#B8B3A8] text-[11px]">
                Wi-Fi: ~{activeSpace.wifiSpeed} (Est.) • {activeSpace.noiseLevel}
              </span>
              <button
                onClick={handleCardClick}
                className="text-[#C8A07E] font-medium hover:underline flex items-center gap-1 text-xs cursor-pointer"
              >
                View <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
