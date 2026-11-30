"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Wifi,
  Users,
  Heart,
  Star,
  Volume2,
  CalendarCheck,
  ArrowRight,
  Zap,
  Coffee,
  Car,
  Lock,
  Wind,
  ExternalLink
} from "lucide-react";
import { StudySpace } from "@/types";
import { Badge } from "@/components/ui/badge";
import { MotionButton } from "@/components/ui/button";
import { springResponsive, iconPopVariants } from "@/lib/animations";
import { useApp } from "@/context/app-context";

interface SpaceCardProps {
  space: StudySpace;
  isCompact?: boolean;
  isSelectedOnMap?: boolean;
  onSelectOnMap?: () => void;
}

const AMENITY_ICON_MAP: Record<string, React.ElementType> = {
  "Wi-Fi": Wifi,
  "Charging Outlets": Zap,
  "AC": Wind,
  "Food & Drinks": Coffee,
  "Parking": Car,
  "Private Rooms": Lock,
  "Restrooms": Users,
};

export function SpaceCard({
  space,
  isCompact = false,
  isSelectedOnMap = false,
  onSelectOnMap,
}: SpaceCardProps) {
  const { isFavorite, toggleFavorite, setBookingSpace } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const isFav = isFavorite(space.id);

  return (
    <motion.div
      whileHover={
        shouldReduceMotion ? undefined : { y: -4, transition: springResponsive }
      }
      onClick={onSelectOnMap}
      className={`glass-card overflow-hidden rounded-3xl border transition-all duration-300 flex flex-col justify-between group shadow-xl h-full ${
        isSelectedOnMap
          ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/50 shadow-[0_0_25px_rgba(200,160,126,0.3)]"
          : "border-white/10 hover:border-[#C8A07E]/40"
      }`}
    >
      {/* Top Image Section */}
      <div className={`relative w-full overflow-hidden bg-zinc-900 shrink-0 ${isCompact ? "h-44 sm:h-48" : "h-52 sm:h-56"}`}>
        <img
          src={space.imageUrl}
          alt={space.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/40 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Badge variant="bronze" className="bg-[#0B0F0E]/80 backdrop-blur-md text-[10px]">
              {space.category}
            </Badge>
            {space.demoBadge && (
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[#B8B3A8] border border-white/10">
                {space.demoBadge}
              </span>
            )}
          </div>

          {/* Favorite Toggle Button */}
          <motion.button
            variants={iconPopVariants}
            initial="initial"
            whileHover={shouldReduceMotion ? undefined : "hover"}
            whileTap={shouldReduceMotion ? undefined : "tap"}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(space.id);
            }}
            className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-black/90 transition-colors cursor-pointer"
            aria-label={isFav ? `Remove ${space.name} from saved` : `Save ${space.name}`}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFav ? "fill-[#C8A07E] text-[#C8A07E]" : "text-white"
              }`}
            />
          </motion.button>
        </div>

        {/* Bottom Price & Noise Level Overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
          <span className="font-bold text-white bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
            {space.hourlyRate > 0 ? `₹${space.hourlyRate} / hr` : "Free Entry"}
          </span>
          <span className="flex items-center gap-1 text-[#C8A07E] bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
            <Volume2 className="w-3.5 h-3.5" />
            {space.noiseLevel}
          </span>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link href={`/spaces/${space.id}`} className="group-hover:text-[#C8A07E] transition-colors">
                <h3 className="text-lg font-bold text-white line-clamp-1">{space.name}</h3>
              </Link>
              <div className="flex items-center justify-between gap-1.5 mt-1">
                <p className="flex items-center gap-1.5 text-xs text-[#B8B3A8] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#6C8B7F] shrink-0" />
                  <span className="truncate">{space.neighborhood}, {space.city}{space.state ? `, ${space.state}` : ""}</span>
                </p>
                <a
                  href={space.googleMapsUrl || `https://maps.google.com/?q=${space.coordinates.lat},${space.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#C8A07E] hover:text-[#D8B494] bg-[#C8A07E]/10 hover:bg-[#C8A07E]/25 border border-[#C8A07E]/30 px-2 py-0.5 rounded-md transition-colors shrink-0"
                  title={`Open ${space.name} on Google Maps`}
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                </a>
              </div>
            </div>

            {/* Rating pill */}
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#C8A07E]/10 border border-[#C8A07E]/20 text-[#C8A07E] text-xs font-semibold shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#C8A07E]" />
              <span>{space.rating.toFixed(1)}</span>
              <span className="text-[10px] text-[#746F66]">({space.reviewsCount})</span>
            </div>
          </div>

          <p className="text-xs text-[#746F66] mt-2 line-clamp-2 leading-relaxed">
            {space.tagline}
          </p>
        </div>

        {/* Specs row: Wi-Fi, Capacity, Outlets */}
        <div className="pt-2.5 border-t border-white/5 space-y-2.5">
          <div className="grid grid-cols-2 gap-2 text-xs text-[#B8B3A8]">
            <span className="flex items-center gap-1.5 truncate" title="Measured download speed">
              <Wifi className="w-3.5 h-3.5 text-[#C8A07E] shrink-0" />
              <span>{space.wifiSpeed}</span>
            </span>
            <span className="flex items-center gap-1.5 truncate" title="Seating capacity">
              <Users className="w-3.5 h-3.5 text-[#6C8B7F] shrink-0" />
              <span>~{space.seatingCapacity} seats</span>
            </span>
          </div>

          {/* Amenities Pills */}
          <div className="flex flex-wrap gap-1">
            {space.amenities.slice(0, 3).map((amenity) => {
              const Icon = AMENITY_ICON_MAP[amenity] || Users;
              return (
                <span
                  key={amenity}
                  className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[#B8B3A8]"
                >
                  <Icon className="w-2.5 h-2.5 text-[#C8A07E]" />
                  {amenity}
                </span>
              );
            })}
            {space.amenities.length > 3 && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/5 text-[#746F66]">
                +{space.amenities.length - 3}
              </span>
            )}
          </div>

          {/* Action Buttons: View Details & Reserve */}
          <div className="flex items-center gap-2 pt-1">
            <a
              href={space.googleMapsUrl || `https://maps.google.com/?q=${space.coordinates.lat},${space.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="py-2 px-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C8A07E]/40 text-xs font-medium text-[#C8A07E] flex items-center justify-center gap-1 transition-colors text-center"
              title="Open in Google Maps"
            >
              <MapPin className="w-3 h-3 text-[#C8A07E]" />
              <span>Maps</span>
            </a>

            <Link
              href={`/spaces/${space.id}`}
              className="flex-1 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C8A07E]/40 text-xs font-medium text-white flex items-center justify-center gap-1 transition-colors text-center"
            >
              Details <ArrowRight className="w-3 h-3 text-[#C8A07E]" />
            </Link>

            <MotionButton
              variant="bronze"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setBookingSpace(space);
              }}
              className="flex-1 text-xs py-2 px-3 rounded-xl justify-center shadow-md font-semibold"
            >
              <CalendarCheck className="w-3.5 h-3.5 mr-1" />
              Reserve Desk
            </MotionButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
