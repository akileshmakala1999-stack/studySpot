"use client";

import React from "react";
import { Building2, MapPin, Mail, Phone, User, FileText, Sparkles, CheckCircle2 } from "lucide-react";
import { HostListingForm } from "@/types";

interface StepVenueDetailsProps {
  data: HostListingForm;
  onChange: (updated: Partial<HostListingForm>) => void;
  errors: Record<string, string>;
}

const COMMON_NEIGHBORHOODS = [
  "Banjara Hills",
  "Jubilee Hills",
  "Madhapur",
  "Gachibowli",
  "Begumpet",
  "Old City",
  "Hitech City",
  "Kondapur",
];

export function StepVenueDetails({ data, onChange, errors }: StepVenueDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <Building2 className="w-3.5 h-3.5" />
          <span>Step 1 of 5</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
          Venue & Location Details
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
          Tell students and remote professionals about your study venue, address, and primary host contact.
        </p>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Space Name */}
        <div className="md:col-span-2 space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
            <span>Study Space Name *</span>
            <span className="text-[11px] text-[#746F66]">e.g. The Glasshouse Study Atelier</span>
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={data.name}
              onChange={(e) => onChange({ name: e.target.value })}
              placeholder="Enter official space name..."
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.name ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.name && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.name}</p>
          )}
        </div>

        {/* Tagline */}
        <div className="md:col-span-2 space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
            <span>Short Catchy Tagline *</span>
            <span className="text-[11px] text-[#746F66]">Summarize ambiance in 1 sentence</span>
          </label>
          <div className="relative">
            <Sparkles className="w-4 h-4 text-[#6C8B7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={data.tagline}
              onChange={(e) => onChange({ tagline: e.target.value })}
              placeholder="e.g. Sunlit acoustic glasshouse with pour-over coffee bar..."
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.tagline ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.tagline && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.tagline}</p>
          )}
        </div>

        {/* Full Description */}
        <div className="md:col-span-2 space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8] flex items-center justify-between">
            <span>Detailed Venue Description *</span>
            <span className="text-[11px] text-[#746F66]">{data.description.length} chars (min 20)</span>
          </label>
          <textarea
            rows={3}
            value={data.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Describe your seating arrangements, lighting, noise discipline, and overall study vibe..."
            className={`glass-input w-full p-3.5 rounded-xl text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] resize-none ${
              errors.description ? "border-red-500/80 bg-red-950/20" : ""
            }`}
          />
          {errors.description && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.description}</p>
          )}
        </div>

        {/* Street Address */}
        <div className="md:col-span-2 space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            Full Physical Address *
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={data.address}
              onChange={(e) => onChange({ address: e.target.value })}
              placeholder="e.g. Plot 42, Road No. 36, Near Metro Pillar 1245..."
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.address ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.address && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.address}</p>
          )}
        </div>

        {/* Neighborhood */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            Neighborhood / Area *
          </label>
          <div className="relative">
            <input
              type="text"
              list="neighborhood-list"
              value={data.neighborhood}
              onChange={(e) => onChange({ neighborhood: e.target.value })}
              placeholder="e.g. Jubilee Hills"
              className={`glass-input w-full h-12 rounded-xl px-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.neighborhood ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
            <datalist id="neighborhood-list">
              {COMMON_NEIGHBORHOODS.map((n) => (
                <option key={n} value={n} />
              ))}
            </datalist>
          </div>
          {errors.neighborhood && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.neighborhood}</p>
          )}
        </div>

        {/* City */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            City *
          </label>
          <input
            type="text"
            value={data.city}
            onChange={(e) => onChange({ city: e.target.value })}
            placeholder="e.g. Hyderabad"
            className={`glass-input w-full h-12 rounded-xl px-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
              errors.city ? "border-red-500/80 bg-red-950/20" : ""
            }`}
          />
          {errors.city && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.city}</p>
          )}
        </div>

        {/* Contact Name */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            Host / Manager Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={data.contactName}
              onChange={(e) => onChange({ contactName: e.target.value })}
              placeholder="e.g. Elena Vance"
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.contactName ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.contactName && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.contactName}</p>
          )}
        </div>

        {/* Contact Email */}
        <div className="space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            Host Contact Email *
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-[#6C8B7F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="email"
              value={data.contactEmail}
              onChange={(e) => onChange({ contactEmail: e.target.value })}
              placeholder="e.g. host@venue.com"
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.contactEmail ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.contactEmail && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.contactEmail}</p>
          )}
        </div>

        {/* Contact Phone */}
        <div className="md:col-span-2 space-y-1.5 text-left">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#B8B3A8]">
            Contact Phone / WhatsApp *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-[#C8A07E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="tel"
              value={data.contactPhone}
              onChange={(e) => onChange({ contactPhone: e.target.value })}
              placeholder="e.g. +91 98490 12345"
              className={`glass-input w-full h-12 rounded-xl pl-10 pr-4 text-xs sm:text-sm text-white placeholder:text-[#746F66] focus:outline-none focus:border-[#C8A07E] ${
                errors.contactPhone ? "border-red-500/80 bg-red-950/20" : ""
              }`}
            />
          </div>
          {errors.contactPhone && (
            <p className="text-[11px] text-red-400 font-medium pl-1">{errors.contactPhone}</p>
          )}
        </div>
      </div>
    </div>
  );
}
