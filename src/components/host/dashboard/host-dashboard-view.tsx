"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  CalendarCheck,
  CalendarClock,
  TrendingUp,
  Activity,
  PlusCircle,
  Sparkles,
  BarChart3,
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { HostListingSubmission } from "@/types";
import { getHostListings, saveHostListings } from "@/lib/host-data";
import { DashboardHeader } from "./dashboard-header";
import { DashboardStats } from "./dashboard-stats";
import { DashboardListings } from "./dashboard-listings";
import { DashboardBookings } from "./dashboard-bookings";
import { DashboardAvailabilityPricing } from "./dashboard-availability-pricing";
import { DashboardAnalytics } from "./dashboard-analytics";
import { DashboardRecentActivity } from "./dashboard-recent-activity";

type SectionId =
  | "section-overview"
  | "section-statistics"
  | "section-listings"
  | "section-bookings"
  | "section-availability"
  | "section-analytics"
  | "section-activity";

interface NavButton {
  id: SectionId;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
}

export function HostDashboardView() {
  const router = useRouter();
  const { currentUser, bookings, cancelBooking } = useApp();

  const [activeSection, setActiveSection] = useState<SectionId>("section-overview");
  const [listings, setListings] = useState<HostListingSubmission[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const isManualScrolling = useRef(false);

  // Load host listings on mount
  useEffect(() => {
    const loaded = getHostListings();
    setListings(loaded);
    setIsLoaded(true);
  }, []);

  // Update listing status (Approve, Pending, Reject)
  const handleUpdateStatus = (
    id: string,
    newStatus: "pending_approval" | "approved" | "rejected"
  ) => {
    const updated = listings.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    setListings(updated);
    saveHostListings(updated);
  };

  // Delete listing
  const handleDeleteListing = (id: string) => {
    const updated = listings.filter((item) => item.id !== id);
    setListings(updated);
    saveHostListings(updated);
  };

  // Edit listing details
  const handleEditListing = (updatedListing: HostListingSubmission) => {
    const updated = listings.map((item) =>
      item.id === updatedListing.id ? updatedListing : item
    );
    setListings(updated);
    saveHostListings(updated);
  };

  // Navigate to listing wizard
  const handleAddNewSpace = () => {
    router.push("/list-space");
  };

  const pendingCount = listings.filter((l) => l.status === "pending_approval").length;

  const NAV_BUTTONS: NavButton[] = [
    { id: "section-overview", label: "Overview", icon: LayoutDashboard },
    { id: "section-statistics", label: "Platform Statistics", icon: BarChart3 },
    {
      id: "section-listings",
      label: "My Listings",
      icon: Building2,
      badge: listings.length,
    },
    {
      id: "section-bookings",
      label: "Bookings",
      icon: CalendarCheck,
      badge: bookings.length,
    },
    {
      id: "section-availability",
      label: "Availability & Pricing",
      icon: CalendarClock,
    },
    {
      id: "section-analytics",
      label: "Earnings & Analytics",
      icon: TrendingUp,
    },
    {
      id: "section-activity",
      label: "Recent Activity",
      icon: Activity,
    },
  ];

  // Smooth scroll to section within the single page without URL navigation
  const scrollToSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    isManualScrolling.current = true;

    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky dashboard navigation bar (~140px)
      const navOffset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
    }

    // Re-enable scroll listener tracking after smooth scroll finishes
    setTimeout(() => {
      isManualScrolling.current = false;
    }, 800);
  };

  // Scroll listener to highlight the active section dynamically as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrolling.current) return;

      const navOffset = 160;
      const scrollPosition = window.scrollY + navOffset;

      const sectionElements = NAV_BUTTONS.map((btn) => ({
        id: btn.id,
        el: document.getElementById(btn.id),
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el && item.el.offsetTop <= scrollPosition) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [NAV_BUTTONS]);

  if (!isLoaded || !currentUser) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-[#C8A07E] text-sm">
          <div className="w-5 h-5 border-2 border-[#C8A07E]/30 border-t-[#C8A07E] rounded-full animate-spin" />
          <span>Synchronizing Host Workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-24 text-left">
      {/* =========================================================================
          SECTION 1: DASHBOARD OVERVIEW & GREETING
         ========================================================================= */}
      <section id="section-overview" className="scroll-mt-40 sm:scroll-mt-48">
        <DashboardHeader currentUser={currentUser} pendingCount={pendingCount} />
      </section>

      {/* =========================================================================
          DEDICATED STICKY DASHBOARD NAVIGATION MENU
          (Click-to-navigate smoothly to each section on the same page)
         ========================================================================= */}
      <div className="sticky top-16 sm:top-20 z-30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-[#0B0F0E]/95 backdrop-blur-2xl border-y border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Navigation Buttons Row */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none py-1 w-full md:w-auto">
            {NAV_BUTTONS.map((btn) => {
              const Icon = btn.icon;
              const isActive = activeSection === btn.id;

              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => scrollToSection(btn.id)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-[#C8A07E] text-[#0B0F0E] shadow-[0_4px_16px_rgba(200,160,126,0.35)] font-bold scale-[1.02]"
                      : "bg-white/[0.04] hover:bg-white/[0.08] text-[#B8B3A8] hover:text-white border border-white/5"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                      isActive ? "text-[#0B0F0E]" : "text-[#C8A07E]"
                    }`}
                  />
                  <span>{btn.label}</span>
                  {btn.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? "bg-[#0B0F0E]/20 text-[#0B0F0E]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {btn.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Action: New Space */}
          <button
            type="button"
            onClick={handleAddNewSpace}
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] border border-[#C8A07E]/30 hover:bg-[#C8A07E]/25 transition-all shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>List New Space</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: KEY PLATFORM STATISTICS
         ========================================================================= */}
      <section id="section-statistics" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Platform Statistics
              </h2>
              <p className="text-xs text-[#B8B3A8]">
                Real-time operational summary across your listings and student reservations
              </p>
            </div>
          </div>
        </div>

        <DashboardStats listings={listings} bookings={bookings} />
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* =========================================================================
          SECTION 3: MY SPACE LISTINGS (Full Management Suite)
         ========================================================================= */}
      <section id="section-listings" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <DashboardListings
          listings={listings}
          onUpdateStatus={handleUpdateStatus}
          onDeleteListing={handleDeleteListing}
          onEditListing={handleEditListing}
          onAddNewSpace={handleAddNewSpace}
          compact={false}
        />
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* =========================================================================
          SECTION 4: BOOKINGS MANAGEMENT
         ========================================================================= */}
      <section id="section-bookings" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <DashboardBookings bookings={bookings} onCancelBooking={cancelBooking} />
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* =========================================================================
          SECTION 5: AVAILABILITY & PRICING
         ========================================================================= */}
      <section id="section-availability" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <DashboardAvailabilityPricing
          listings={listings}
          onUpdateListing={handleEditListing}
        />
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* =========================================================================
          SECTION 6: EARNINGS & ANALYTICS
         ========================================================================= */}
      <section id="section-analytics" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <DashboardAnalytics listings={listings} bookings={bookings} />
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* =========================================================================
          SECTION 7: RECENT ACTIVITY TIMELINE
         ========================================================================= */}
      <section id="section-activity" className="scroll-mt-40 sm:scroll-mt-48 space-y-4">
        <DashboardRecentActivity listings={listings} bookings={bookings} />
      </section>
    </div>
  );
}
