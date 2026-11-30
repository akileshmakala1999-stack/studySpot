"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Star,
  MapPin,
  ExternalLink,
  RotateCcw,
  Clock,
} from "lucide-react";
import { StudySpace } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentRecentViewsProps {
  recentSpaces: StudySpace[];
  onClearHistory: () => void;
}

export function StudentRecentViews({
  recentSpaces,
  onClearHistory,
}: StudentRecentViewsProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#6C8B7F]/15 text-[#6C8B7F] flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Recently Viewed Spaces
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#B8B3A8] font-semibold">
              {recentSpaces.length} Visited
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Workspaces and quiet study halls you have explored recently during this session.
          </p>
        </div>

        {recentSpaces.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="self-start sm:self-auto text-xs text-[#746F66] hover:text-[#C8A07E] transition-colors flex items-center gap-1.5 cursor-pointer py-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear Browsing History</span>
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {recentSpaces.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentSpaces.map((space) => (
            <Link
              key={space.id}
              href={`/spaces/${space.id}`}
              className="glass-card rounded-2xl border border-white/10 hover:border-[#C8A07E]/40 transition-all overflow-hidden flex flex-col justify-between group p-3.5 space-y-3"
            >
              {/* Photo & Badge */}
              <div className="relative h-32 w-full rounded-xl overflow-hidden bg-zinc-900">
                <img
                  src={space.imageUrl}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 text-[9px] font-semibold px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-[#C8A07E] border border-white/10 uppercase">
                  {space.category}
                </span>
                <div className="absolute bottom-2 left-2 flex items-center gap-1 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  <Star className="w-3 h-3 fill-[#C8A07E] text-[#C8A07E]" />
                  <span>{space.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#C8A07E] transition-colors truncate">
                  {space.name}
                </h4>
                <p className="text-[11px] text-[#B8B3A8] truncate flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#6C8B7F] shrink-0" />
                  <span>{space.neighborhood}</span>
                </p>
              </div>

              {/* Price & Action */}
              <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs">
                <span className="text-[11px] font-semibold text-[#C8A07E]">
                  {space.hourlyRate > 0 ? `₹${space.hourlyRate}/hr` : "Free"}
                </span>
                <span className="text-[10px] text-[#B8B3A8] group-hover:text-white flex items-center gap-0.5 font-medium">
                  View <ExternalLink className="w-2.5 h-2.5 text-[#C8A07E]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-white/10 text-center space-y-3 max-w-md mx-auto">
          <Clock className="w-8 h-8 text-[#746F66] mx-auto" />
          <h4 className="text-sm font-bold text-white">No Browsing History Yet</h4>
          <p className="text-xs text-[#B8B3A8] leading-relaxed">
            Spaces you explore on StudySpot will automatically appear here for quick reference during your study sessions.
          </p>
          <div className="pt-2">
            <Link href="/spaces">
              <MotionButton
                variant="bronze"
                size="sm"
                className="rounded-xl text-xs font-semibold px-4 py-2 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 mr-1.5" />
                Explore Study Spaces
              </MotionButton>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
