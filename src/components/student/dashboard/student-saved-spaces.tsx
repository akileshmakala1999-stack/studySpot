"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Star,
  MapPin,
  Trash2,
  ExternalLink,
  Compass,
  Volume2,
  Wifi,
} from "lucide-react";
import { StudySpace } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentSavedSpacesProps {
  savedSpaces: StudySpace[];
  onRemoveFavorite: (spaceId: string) => void;
}

export function StudentSavedSpaces({
  savedSpaces,
  onRemoveFavorite,
}: StudentSavedSpacesProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-red-500/15 text-[#C8A07E] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-[#C8A07E] text-[#C8A07E]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Saved Study Spaces
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30 font-semibold">
              {savedSpaces.length} Bookmarked
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Your bookmarked libraries, quiet study cafés, and reserved study sanctuaries.
          </p>
        </div>

        <Link href="/spaces">
          <MotionButton
            variant="outline"
            size="sm"
            className="rounded-xl text-xs font-semibold px-4 py-2 border-white/10 hover:border-[#C8A07E]/40 text-[#C8A07E] cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 mr-1.5" />
            Discover More Spaces
          </MotionButton>
        </Link>
      </div>

      {/* Grid or Empty State */}
      {savedSpaces.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedSpaces.map((space) => (
            <div
              key={space.id}
              className="glass-card rounded-3xl border border-white/10 hover:border-white/20 transition-all overflow-hidden flex flex-col justify-between shadow-xl group"
            >
              {/* Photo & Badges */}
              <div className="relative h-44 w-full bg-zinc-900 overflow-hidden">
                <img
                  src={space.imageUrl}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-transparent to-black/20" />

                {/* Top Category & Remove Button */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#C8A07E] border border-white/10 uppercase tracking-wider">
                    {space.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(space.id)}
                    className="p-2 rounded-full bg-black/60 hover:bg-red-500/30 backdrop-blur-md border border-white/10 text-red-300 transition-colors cursor-pointer"
                    title="Remove from saved spaces"
                    aria-label={`Remove ${space.name} from saved spaces`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Bottom Overlay Rating */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs font-bold text-[#C8A07E]">
                  <Star className="w-3.5 h-3.5 fill-[#C8A07E]" />
                  <span>{space.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-[#C8A07E] transition-colors">
                    {space.name}
                  </h3>
                  <p className="text-xs text-[#B8B3A8] flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-[#6C8B7F] shrink-0" />
                    <span>{space.neighborhood}, {space.city}</span>
                  </p>
                </div>

                {/* Telemetry Chips */}
                <div className="flex items-center gap-2 text-[11px] text-[#B8B3A8] py-1 border-y border-white/5">
                  <span className="flex items-center gap-1">
                    <Volume2 className="w-3 h-3 text-[#6C8B7F]" />
                    {space.noiseLevel}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-[#C8A07E]" />
                    {space.wifiSpeed}
                  </span>
                </div>

                {/* Footer Price & View Link */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <span className="text-[10px] text-[#746F66] uppercase block">Rate</span>
                    <span className="text-xs font-bold text-[#C8A07E]">
                      {space.hourlyRate > 0 ? `₹${space.hourlyRate} / hr` : "Free Admission"}
                    </span>
                  </div>

                  <Link
                    href={`/spaces/${space.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors"
                  >
                    <span>View Space</span>
                    <ExternalLink className="w-3 h-3 text-[#C8A07E]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/10 text-center space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-red-500/15 border border-red-500/30 text-[#C8A07E] flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-white">No Saved Spaces Yet</h3>
          <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
            Click the heart icon on any study space card or details page to bookmark it here for fast reservation access.
          </p>
          <div className="pt-2">
            <Link href="/spaces">
              <MotionButton
                variant="bronze"
                size="default"
                className="rounded-xl text-xs font-semibold px-5 py-2.5 shadow-lg cursor-pointer"
              >
                <Compass className="w-4 h-4 mr-1.5" />
                Browse Spaces
              </MotionButton>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
