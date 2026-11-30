"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Building2,
  Sliders,
  ImagePlus,
  Clock,
  FileCheck,
  Check,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Save,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { HostListingForm, HostListingSubmission } from "@/types";
import { MotionButton } from "@/components/ui/button";
import { StepVenueDetails } from "@/components/host/step-venue-details";
import { StepTypeAmenities } from "@/components/host/step-type-amenities";
import { StepPhotos } from "@/components/host/step-photos";
import { StepCapacityPricing } from "@/components/host/step-capacity-pricing";
import { StepReviewSubmit } from "@/components/host/step-review-submit";
import { useApp } from "@/context/app-context";

const DRAFT_STORAGE_KEY = "studyspot_host_draft";
const SUBMISSIONS_STORAGE_KEY = "studyspot_host_submissions";

const INITIAL_FORM_DATA: HostListingForm = {
  name: "The Glasshouse Study Atelier",
  tagline: "Sunlit biophilic workspace with pour-over coffee bar and silent pods",
  description: "Designed for deep focus, research, and quiet collaboration. Features double-height glass ceilings, abundant living greenery, Herman Miller ergonomic chairs, and high-speed dedicated fiber connection.",
  address: "Plot 42, Road No. 36, Jubilee Hills",
  neighborhood: "Jubilee Hills",
  city: "Hyderabad",
  contactName: "Elena Vance",
  contactEmail: "elena@botanical-lounge.com",
  contactPhone: "+91 98490 55432",

  category: "Coworking",
  noiseLevel: "Quiet",
  wifiSpeedMbps: 300,
  hasAirConditioning: true,
  powerOutlets: "Abundant",
  amenities: [
    "Wi-Fi",
    "Charging Outlets",
    "AC",
    "Parking",
    "Food & Drinks",
    "Private Rooms",
    "Restrooms",
    "Ergonomic Chairs",
  ],

  photos: [
    {
      id: "photo-preset-1",
      name: "The Glasshouse Main Atrium",
      size: 512000,
      dataUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      isCover: true,
    },
    {
      id: "photo-preset-2",
      name: "Silent Work Desks",
      size: 420000,
      dataUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      isCover: false,
    },
  ],

  openingTime: "08:00 AM",
  closingTime: "10:00 PM",
  availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  totalSeats: 65,
  availableSeats: 25,
  hourlyRate: 160,
};

const STEPS = [
  { step: 1, label: "Venue Details", shortLabel: "Venue", icon: Building2 },
  { step: 2, label: "Type & Amenities", shortLabel: "Amenities", icon: Sliders },
  { step: 3, label: "Photography", shortLabel: "Photos", icon: ImagePlus },
  { step: 4, label: "Hours & Pricing", shortLabel: "Pricing", icon: Clock },
  { step: 5, label: "Review & Submit", shortLabel: "Review", icon: FileCheck },
];

export function ListingWizard() {
  const { currentUser } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<HostListingForm>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<HostListingSubmission | null>(null);
  const [draftSavedFeedback, setDraftSavedFeedback] = useState<boolean>(false);

  // Hydrate draft from localStorage
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed && typeof parsed === "object") {
          setFormData((prev) => ({ ...prev, ...parsed }));
        }
      }
    } catch {
      // LocalStorage error fallback
    }
  }, []);

  // Save draft whenever formData changes with resilient quota fallback
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // If full draft exceeds quota (e.g. multiple photos), safely persist text fields and lightweight photo placeholders
      try {
        const lightweightDraft = {
          ...formData,
          photos: formData.photos.map((p, idx) => ({
            ...p,
            dataUrl: p.dataUrl.length > 50000 ? `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80` : p.dataUrl,
          })),
        };
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(lightweightDraft));
      } catch {
        // Safe failover
      }
    }
  }, [formData]);

  const handleUpdate = (updated: Partial<HostListingForm>) => {
    setFormData((prev) => ({ ...prev, ...updated }));
    // Clear relevant errors
    const updatedKeys = Object.keys(updated);
    setErrors((prev) => {
      const copy = { ...prev };
      updatedKeys.forEach((k) => delete copy[k]);
      return copy;
    });
  };

  const handleManualSaveDraft = () => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
      setDraftSavedFeedback(true);
      setTimeout(() => setDraftSavedFeedback(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleClearDraft = () => {
    if (window.confirm("Clear all draft listing fields and reset to defaults?")) {
      setFormData(INITIAL_FORM_DATA);
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }
      setErrors({});
      setCurrentStep(1);
    }
  };

  // Step Validation Logic
  const validateStep = (stepNum: number): boolean => {
    const errs: Record<string, string> = {};

    if (stepNum === 1) {
      if (!formData.name.trim() || formData.name.trim().length < 3) {
        errs.name = "Please enter a valid space name (at least 3 characters).";
      }
      if (!formData.tagline.trim() || formData.tagline.trim().length < 10) {
        errs.tagline = "Tagline must be at least 10 characters long.";
      }
      if (!formData.description.trim() || formData.description.trim().length < 20) {
        errs.description = "Please provide a detailed description (at least 20 characters).";
      }
      if (!formData.address.trim() || formData.address.trim().length < 5) {
        errs.address = "Please provide a complete physical address.";
      }
      if (!formData.neighborhood.trim()) {
        errs.neighborhood = "Neighborhood area is required.";
      }
      if (!formData.city.trim()) {
        errs.city = "City is required.";
      }
      if (!formData.contactName.trim()) {
        errs.contactName = "Host contact name is required.";
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.contactEmail.trim())) {
        errs.contactEmail = "Please enter a valid contact email address.";
      }
      if (!formData.contactPhone.trim() || formData.contactPhone.trim().length < 8) {
        errs.contactPhone = "Please provide a valid phone number (at least 8 digits).";
      }
    } else if (stepNum === 2) {
      if (!formData.category) {
        errs.category = "Please select a venue category.";
      }
      if (!formData.noiseLevel) {
        errs.noiseLevel = "Please specify the acoustic noise level.";
      }
      if (!formData.wifiSpeedMbps || formData.wifiSpeedMbps < 10) {
        errs.wifiSpeedMbps = "Wi-Fi speed must be at least 10 Mbps.";
      }
      if (formData.amenities.length === 0) {
        errs.amenities = "Please select at least 1 amenity.";
      }
    } else if (stepNum === 3) {
      if (formData.photos.length === 0) {
        errs.photos = "Please upload or select at least 1 workspace photograph.";
      }
    } else if (stepNum === 4) {
      if (!formData.openingTime) {
        errs.openingTime = "Opening time is required.";
      }
      if (!formData.closingTime) {
        errs.closingTime = "Closing time is required.";
      }
      if (formData.availableDays.length === 0) {
        errs.availableDays = "Please select at least one available open day.";
      }
      if (!formData.totalSeats || formData.totalSeats <= 0) {
        errs.totalSeats = "Total physical seats must be greater than 0.";
      }
      if (!formData.availableSeats || formData.availableSeats <= 0) {
        errs.availableSeats = "Bookable seats must be greater than 0.";
      } else if (formData.availableSeats > formData.totalSeats) {
        errs.availableSeats = "Bookable desks cannot exceed total venue seats.";
      }
      if (formData.hourlyRate < 0) {
        errs.hourlyRate = "Hourly rate cannot be negative.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setCurrentStep((prev) => Math.min(5, prev + 1));
    }
  };

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleJumpToStep = (targetStep: number) => {
    // Only allow jumping back to completed/earlier steps, or if current step is valid
    if (targetStep < currentStep) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setCurrentStep(targetStep);
    } else if (validateStep(currentStep)) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setCurrentStep(targetStep);
    }
  };

  // Submit Handler
  const handleSubmitListing = () => {
    if (!validateStep(1) || !validateStep(2) || !validateStep(3) || !validateStep(4)) {
      alert("Some previous steps contain errors. Please review the highlighted fields.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const referenceCode = `LST-2026-${randomSuffix}`;

      const submission: HostListingSubmission = {
        ...formData,
        id: `submission-${Date.now()}`,
        referenceCode,
        status: "pending_approval",
        submittedAt: new Date().toISOString(),
        hostId: currentUser?.id || "user-host",
        hostName: currentUser?.name || formData.contactName,
        hostEmail: currentUser?.email || formData.contactEmail,
      };

      // Persist in localStorage
      try {
        const existing = JSON.parse(localStorage.getItem(SUBMISSIONS_STORAGE_KEY) || "[]");
        localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify([submission, ...existing]));
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {
        // ignore
      }

      setSubmissionResult(submission);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  const handleResetForNewListing = () => {
    setSubmissionResult(null);
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(1);
    setErrors({});
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Top Stepper Progress Header */}
      {!submissionResult && (
        <div className="mb-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C8A07E] block">
                Partner Venue Onboarding
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">
                Host Listing Wizard
              </h1>
            </div>

            {/* Draft Controls */}
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={handleManualSaveDraft}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#B8B3A8] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Save current progress locally"
              >
                <Save className="w-3.5 h-3.5 text-[#C8A07E]" />
                <span className="hidden sm:inline">
                  {draftSavedFeedback ? "Draft Saved!" : "Save Draft"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleClearDraft}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#746F66] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Reset wizard to defaults"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>

          {/* Stepper Bar */}
          <div className="p-4 sm:p-5 rounded-3xl glass-card border border-white/10 shadow-xl">
            <div className="flex items-center justify-between relative">
              {/* Connecting Progress Line */}
              <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-[2px] bg-white/10 -z-0" />
              <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-[2px] -z-0 pointer-events-none">
                <div
                  className="h-full bg-[#C8A07E] transition-all duration-300"
                  style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
                />
              </div>

              {STEPS.map((s) => {
                const isCompleted = s.step < currentStep;
                const isCurrent = s.step === currentStep;

                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => handleJumpToStep(s.step)}
                    className="relative z-10 flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer group"
                  >
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all duration-300 border ${
                        isCompleted
                          ? "bg-[#C8A07E] border-[#C8A07E] text-[#0B0F0E] shadow-[0_0_15px_rgba(200,160,126,0.4)]"
                          : isCurrent
                          ? "bg-[#111614] border-[#C8A07E] text-[#C8A07E] shadow-[0_0_15px_rgba(200,160,126,0.3)] ring-4 ring-[#C8A07E]/15"
                          : "bg-[#111614] border-white/15 text-[#746F66] group-hover:border-white/30"
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : s.step}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-semibold whitespace-nowrap transition-colors ${
                        isCurrent
                          ? "text-[#C8A07E]"
                          : isCompleted
                          ? "text-white"
                          : "text-[#746F66]"
                      }`}
                    >
                      <span className="hidden sm:inline">{s.label}</span>
                      <span className="sm:hidden">{s.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Wizard Form Card */}
      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep + (submissionResult ? "-done" : "")}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -15 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {currentStep === 1 && (
              <StepVenueDetails
                data={formData}
                onChange={handleUpdate}
                errors={errors}
              />
            )}
            {currentStep === 2 && (
              <StepTypeAmenities
                data={formData}
                onChange={handleUpdate}
                errors={errors}
              />
            )}
            {currentStep === 3 && (
              <StepPhotos
                data={formData}
                onChange={handleUpdate}
                errors={errors}
              />
            )}
            {currentStep === 4 && (
              <StepCapacityPricing
                data={formData}
                onChange={handleUpdate}
                errors={errors}
              />
            )}
            {currentStep === 5 && (
              <StepReviewSubmit
                data={formData}
                onEditStep={handleJumpToStep}
                onSubmit={handleSubmitListing}
                isSubmitting={isSubmitting}
                submissionResult={submissionResult}
                onReset={handleResetForNewListing}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Wizard Footer Controls (Visible on Steps 1 to 4) */}
        {!submissionResult && currentStep < 5 && (
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#B8B3A8] hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <MotionButton
              variant="bronze"
              size="default"
              onClick={handleNext}
              className="rounded-xl text-xs font-semibold px-6 py-3 shadow-xl cursor-pointer"
            >
              <span>Continue to Next Step</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </MotionButton>
          </div>
        )}

        {/* Back Button for Step 5 prior to submission */}
        {!submissionResult && currentStep === 5 && (
          <div className="flex items-center justify-start pt-6 mt-6 border-t border-white/10">
            <button
              type="button"
              onClick={handleBack}
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#B8B3A8] hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Pricing</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
