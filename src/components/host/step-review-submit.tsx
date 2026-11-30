"use client";

import React from "react";
import Link from "next/link";
import {
  FileCheck,
  Building2,
  MapPin,
  Volume2,
  Wifi,
  Users,
  DollarSign,
  Clock,
  Calendar,
  CheckCircle2,
  Edit3,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  PlusCircle,
  Compass
} from "lucide-react";
import { HostListingForm, HostListingSubmission } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StepReviewSubmitProps {
  data: HostListingForm;
  onEditStep: (stepNumber: number) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  submissionResult: HostListingSubmission | null;
  onReset: () => void;
}

export function StepReviewSubmit({
  data,
  onEditStep,
  onSubmit,
  isSubmitting,
  submissionResult,
  onReset,
}: StepReviewSubmitProps) {
  // If already submitted, display the Success Confirmation Screen
  if (submissionResult) {
    return (
      <div className="space-y-6 text-center max-w-2xl mx-auto py-6">
        <div className="w-16 h-16 rounded-2xl bg-[#6C8B7F]/20 border border-[#6C8B7F]/40 text-[#6C8B7F] flex items-center justify-center mx-auto shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/40 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Listing Submitted for Editorial Review</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Submission Received!
          </h2>
          <p className="text-xs sm:text-sm text-[#B8B3A8] max-w-md mx-auto">
            Your space has been registered in the StudySpot demonstration sandbox and marked as <strong className="text-white">Pending Approval</strong>.
          </p>
        </div>

        {/* Confirmation Summary Card */}
        <div className="glass-card p-6 rounded-3xl border border-white/15 text-left space-y-4 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span className="text-[10px] text-[#746F66] uppercase block font-semibold">Demo Listing Ref</span>
              <span className="font-mono text-base font-bold text-[#C8A07E]">
                {submissionResult.referenceCode}
              </span>
            </div>
            <div className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold">
              ● Pending Approval
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-[#746F66] block">Space Name:</span>
              <strong className="text-white text-sm">{submissionResult.name}</strong>
            </div>
            <div>
              <span className="text-[#746F66] block">Category:</span>
              <strong className="text-[#C8A07E]">{submissionResult.category}</strong>
            </div>
            <div>
              <span className="text-[#746F66] block">Location:</span>
              <span className="text-white">{submissionResult.neighborhood}, {submissionResult.city}</span>
            </div>
            <div>
              <span className="text-[#746F66] block">Hourly Rate:</span>
              <span className="text-white font-semibold">
                {submissionResult.hourlyRate === 0 ? "Free Admission" : `₹${submissionResult.hourlyRate} / hr`}
              </span>
            </div>
            <div>
              <span className="text-[#746F66] block">Bookable Seats:</span>
              <span className="text-white">{submissionResult.availableSeats} of {submissionResult.totalSeats} seats</span>
            </div>
            <div>
              <span className="text-[#746F66] block">Submitted By:</span>
              <span className="text-white">{submissionResult.hostName} ({submissionResult.hostEmail})</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/5 text-[11px] text-[#B8B3A8] leading-relaxed">
            <span className="font-semibold text-white">Demonstration Notice:</span> This simulated submission is preserved in your browser's local sandbox storage (`studyspot_host_submissions`). In a production release, our editorial curation team audits acoustic decibel levels and verifies Wi-Fi fiber performance before publishing.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <MotionButton
            variant="bronze"
            size="default"
            onClick={onReset}
            className="w-full sm:w-auto rounded-xl text-xs font-semibold shadow-xl px-6 py-3 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 mr-2" />
            Submit Another Study Space
          </MotionButton>

          <Link
            href="/spaces"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#B8B3A8] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5" />
            Explore Study Spaces
          </Link>
        </div>
      </div>
    );
  }

  // Pre-Submission Review View
  const coverPhoto = data.photos.find((p) => p.isCover) || data.photos[0];

  return (
    <div className="space-y-6 text-left">
      {/* Step Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <FileCheck className="w-3.5 h-3.5" />
          <span>Step 5 of 5</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-1">
          Review & Submit Listing
        </h2>
        <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
          Verify your space details, photos, and capacity settings before submitting for simulated approval.
        </p>
      </div>

      {/* Live Preview Card */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#B8B3A8]">
          <span className="font-semibold uppercase tracking-wider text-[#C8A07E] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Live Listing Preview
          </span>
          <span className="text-[11px] text-[#746F66]">How visitors will view your space card</span>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden border border-[#C8A07E]/30 shadow-2xl max-w-xl mx-auto">
          {/* Card Hero Image */}
          <div className="aspect-[16/9] relative bg-black/60">
            {coverPhoto ? (
              <img
                src={coverPhoto.dataUrl}
                alt={data.name || "Study Space"}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#746F66]">
                No Cover Photo Selected
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#111614] via-transparent to-black/30" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <span className="px-2.5 py-1 rounded-full bg-[#111614]/85 backdrop-blur-md text-[11px] font-bold text-white border border-white/10">
                {data.category}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/40 text-[10px] font-semibold">
                ● Pending Approval
              </span>
            </div>

            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C8A07E] text-[#0B0F0E] text-[11px] font-bold shadow-md">
              {data.hourlyRate === 0 ? "Free Entry" : `₹${data.hourlyRate}/hr`}
            </div>

            {/* Bottom Card Title */}
            <div className="absolute bottom-3 left-4 right-4">
              <h3 className="text-xl font-bold text-white drop-shadow-md truncate">
                {data.name || "Untitled Study Space"}
              </h3>
              <p className="text-xs text-[#EFECE6]/90 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#C8A07E]" />
                {data.neighborhood || "Neighborhood"}, {data.city || "City"}
              </p>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-3.5 bg-[#111614]">
            <p className="text-xs text-[#B8B3A8] line-clamp-2 leading-relaxed">
              {data.tagline || data.description || "No description provided."}
            </p>

            {/* Specs Row */}
            <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl bg-white/[0.03] border border-white/5 text-xs text-center">
              <div>
                <span className="text-[10px] text-[#746F66] block">Acoustics</span>
                <span className="font-semibold text-white">{data.noiseLevel}</span>
              </div>
              <div className="border-x border-white/5">
                <span className="text-[10px] text-[#746F66] block">Wi-Fi</span>
                <span className="font-semibold text-white">{data.wifiSpeedMbps} Mbps</span>
              </div>
              <div>
                <span className="text-[10px] text-[#746F66] block">Bookable</span>
                <span className="font-semibold text-white">{data.availableSeats} Desks</span>
              </div>
            </div>

            {/* Amenities Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {data.amenities.slice(0, 6).map((a) => (
                <span
                  key={a}
                  className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] text-[#B8B3A8]"
                >
                  {a}
                </span>
              ))}
              {data.amenities.length > 6 && (
                <span className="px-2 py-0.5 rounded-lg bg-white/5 text-[10px] text-[#746F66]">
                  +{data.amenities.length - 6} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Structured Sections with Edit Shortcuts */}
      <div className="space-y-4 pt-2">
        {/* Section 1: Venue & Contact */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C8A07E] flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> 1. Venue & Contact
            </span>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="text-xs text-[#B8B3A8] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" /> Edit
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#B8B3A8]">
            <div><strong className="text-white">Name:</strong> {data.name}</div>
            <div><strong className="text-white">Address:</strong> {data.address}</div>
            <div><strong className="text-white">Neighborhood / City:</strong> {data.neighborhood}, {data.city}</div>
            <div><strong className="text-white">Host Contact:</strong> {data.contactName} ({data.contactPhone})</div>
          </div>
        </div>

        {/* Section 2: Classification & Tech Specs */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6C8B7F] flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> 2. Classification & Specs
            </span>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="text-xs text-[#B8B3A8] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" /> Edit
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#B8B3A8]">
            <div><strong className="text-white">Category:</strong> {data.category}</div>
            <div><strong className="text-white">Noise Level:</strong> {data.noiseLevel}</div>
            <div><strong className="text-white">Wi-Fi Bandwidth:</strong> {data.wifiSpeedMbps} Mbps fiber</div>
            <div><strong className="text-white">Power Outlets:</strong> {data.powerOutlets}</div>
          </div>
        </div>

        {/* Section 3: Photos */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C8A07E] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> 3. Gallery Images ({data.photos.length})
            </span>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="text-xs text-[#B8B3A8] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" /> Edit
            </button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none">
            {data.photos.map((p) => (
              <img
                key={p.id}
                src={p.dataUrl}
                alt={p.name}
                className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/10"
              />
            ))}
          </div>
        </div>

        {/* Section 4: Schedule, Capacity & Pricing */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6C8B7F] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> 4. Hours, Capacity & Pricing
            </span>
            <button
              type="button"
              onClick={() => onEditStep(4)}
              className="text-xs text-[#B8B3A8] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3 h-3" /> Edit
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#B8B3A8]">
            <div><strong className="text-white">Daily Hours:</strong> {data.openingTime} – {data.closingTime}</div>
            <div><strong className="text-white">Open Days:</strong> {data.availableDays.join(", ")}</div>
            <div><strong className="text-white">Desk Inventory:</strong> {data.availableSeats} of {data.totalSeats} seats bookable</div>
            <div><strong className="text-white">Hourly Rate:</strong> {data.hourlyRate === 0 ? "Free Entry" : `₹${data.hourlyRate} / hr`}</div>
          </div>
        </div>
      </div>

      {/* Simulated Submission Notice */}
      <div className="p-3.5 rounded-2xl bg-[#C8A07E]/10 border border-[#C8A07E]/25 text-xs text-[#EFECE6] flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#C8A07E] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#C8A07E]">Simulated Submission Guarantee:</span> Submitting will record your listing in the browser local state as <em>Pending Approval</em>. No live servers, charges, or database entries are created.
        </div>
      </div>

      {/* Final Submit Button */}
      <div className="pt-2">
        <MotionButton
          variant="bronze"
          size="default"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="w-full justify-center rounded-xl text-sm font-semibold py-3.5 shadow-2xl cursor-pointer"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-[#0B0F0E] border-t-transparent rounded-full animate-spin" />
              Submitting Space Listing...
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Submit Space for Review (Simulated)
            </span>
          )}
        </MotionButton>
      </div>
    </div>
  );
}
