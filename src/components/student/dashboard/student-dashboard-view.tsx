"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  CalendarCheck,
  History,
  Heart,
  Compass,
  UserCheck,
  Activity,
} from "lucide-react";
import { useApp } from "@/context/app-context";
import { DemoBooking, DemoUser, StudySpace, StudentActivityEvent } from "@/types";
import { SAMPLE_STUDY_SPACES, DEFAULT_TIME_SLOTS } from "@/lib/sample-data";
import { StudentOverview } from "./student-overview";
import { StudentUpcomingReservations } from "./student-upcoming-reservations";
import { StudentBookingHistory } from "./student-booking-history";
import { StudentSavedSpaces } from "./student-saved-spaces";
import { StudentRecentViews } from "./student-recent-views";
import { StudentProfileSummary } from "./student-profile-summary";
import { StudentRecentActivity } from "./student-recent-activity";
import { StudentBookingPassModal } from "./student-booking-pass-modal";

type SectionId =
  | "section-overview"
  | "section-upcoming"
  | "section-history"
  | "section-saved"
  | "section-recent-views"
  | "section-profile"
  | "section-activity";

interface NavButton {
  id: SectionId;
  label: string;
  icon: React.ElementType;
  badge?: number | string;
}

export function StudentDashboardView() {
  const { currentUser, bookings, cancelBooking, favorites, toggleFavorite, login } = useApp();

  const [activeSection, setActiveSection] = useState<SectionId>("section-overview");
  const [selectedPassBooking, setSelectedPassBooking] = useState<DemoBooking | null>(null);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const isManualScrolling = useRef(false);

  // Load recently viewed spaces from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("studyspot_recently_viewed");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setRecentlyViewedIds(parsed);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleClearRecentViews = () => {
    try {
      localStorage.removeItem("studyspot_recently_viewed");
      setRecentlyViewedIds([]);
    } catch {
      // ignore
    }
  };

  // Derive upcoming and cancelled bookings
  const upcomingBookings = bookings.filter((b) => b.status === "confirmed");
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

  // Calculate total study hours directly from confirmed bookings
  const totalStudyHours = upcomingBookings.reduce((acc, curr) => {
    const slot = DEFAULT_TIME_SLOTS.find((s) => s.id === curr.slotId);
    const durationHours = slot ? slot.hours : 4;
    return acc + durationHours * (curr.seats || 1);
  }, 0);

  // Map saved spaces
  const savedSpaces: StudySpace[] = favorites
    .map((id) => SAMPLE_STUDY_SPACES.find((s) => s.id === id))
    .filter((s): s is StudySpace => Boolean(s));

  // Map recently viewed spaces
  const recentSpaces: StudySpace[] = recentlyViewedIds
    .map((id) => SAMPLE_STUDY_SPACES.find((s) => s.id === id))
    .filter((s): s is StudySpace => Boolean(s));

  // Derive chronological activity events
  const activities: StudentActivityEvent[] = [
    ...upcomingBookings.map((b) => ({
      id: `act-book-${b.id}`,
      type: "booking_created" as const,
      title: `Reserved ${b.seats} desk pass at ${b.spaceName}`,
      description: `Scheduled for ${b.date} (${b.slotLabel}). Pass Reference: ${b.referenceCode}.`,
      timestamp: b.date === "Tomorrow" ? "Just now" : "Recent session",
      badgeLabel: "Confirmed Pass",
      referenceId: b.referenceCode,
    })),
    ...cancelledBookings.map((b) => ({
      id: `act-cancel-${b.id}`,
      type: "booking_cancelled" as const,
      title: `Cancelled reservation at ${b.spaceName}`,
      description: `Reference ${b.referenceCode} was cancelled. Desk capacity restored to venue slot.`,
      timestamp: "Recently",
      badgeLabel: "Refunded",
      referenceId: b.referenceCode,
    })),
    ...savedSpaces.slice(0, 2).map((s) => ({
      id: `act-fav-${s.id}`,
      type: "space_saved" as const,
      title: `Bookmarked ${s.name}`,
      description: `Added ${s.category} venue in ${s.neighborhood} to saved spaces.`,
      timestamp: "Active Bookmark",
      badgeLabel: "Saved",
    })),
  ];

  const NAV_BUTTONS: NavButton[] = [
    { id: "section-overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "section-upcoming",
      label: "Upcoming Reservations",
      icon: CalendarCheck,
      badge: upcomingBookings.length,
    },
    {
      id: "section-history",
      label: "Booking History",
      icon: History,
      badge: cancelledBookings.length + 2, // cancelled + 2 sample completed
    },
    {
      id: "section-saved",
      label: "Saved Spaces",
      icon: Heart,
      badge: savedSpaces.length,
    },
    {
      id: "section-recent-views",
      label: "Recently Viewed",
      icon: Compass,
      badge: recentSpaces.length > 0 ? recentSpaces.length : undefined,
    },
    { id: "section-profile", label: "Profile", icon: UserCheck },
    { id: "section-activity", label: "Recent Activity", icon: Activity },
  ];

  // Smooth scroll to section within the single page without URL navigation
  const scrollToSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    isManualScrolling.current = true;

    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isManualScrolling.current = false;
    }, 800);
  };

  // Scroll listener to update active section pill dynamically as user scrolls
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

  if (!currentUser) return null;

  return (
    <div className="space-y-12 pb-24 text-left">
      {/* =========================================================================
          SECTION 1: STUDENT OVERVIEW & WELCOME
         ========================================================================= */}
      <section id="section-overview" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentOverview
          currentUser={currentUser}
          upcomingCount={upcomingBookings.length}
          completedCount={2}
          savedCount={savedSpaces.length}
          totalStudyHours={totalStudyHours}
        />
      </section>

      {/* =========================================================================
          DEDICATED STICKY DASHBOARD NAVIGATION MENU
          (Click-to-navigate smoothly to each section on the same page)
         ========================================================================= */}
      <div className="sticky top-16 sm:top-20 z-30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3 bg-[#0B0F0E]/95 backdrop-blur-2xl border-y border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar scrollbar-none py-1 w-full pr-2">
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
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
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
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: UPCOMING RESERVATIONS
         ========================================================================= */}
      <section id="section-upcoming" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentUpcomingReservations
          bookings={upcomingBookings}
          onViewPass={(booking) => setSelectedPassBooking(booking)}
          onCancelBooking={(id) => cancelBooking(id)}
        />
      </section>

      {/* =========================================================================
          SECTION 3: BOOKING HISTORY
         ========================================================================= */}
      <section id="section-history" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentBookingHistory cancelledBookings={cancelledBookings} />
      </section>

      {/* =========================================================================
          SECTION 4: SAVED STUDY SPACES
         ========================================================================= */}
      <section id="section-saved" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentSavedSpaces
          savedSpaces={savedSpaces}
          onRemoveFavorite={(id) => toggleFavorite(id)}
        />
      </section>

      {/* =========================================================================
          SECTION 5: RECENTLY VIEWED SPACES
         ========================================================================= */}
      <section id="section-recent-views" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentRecentViews
          recentSpaces={recentSpaces}
          onClearHistory={handleClearRecentViews}
        />
      </section>

      {/* =========================================================================
          SECTION 6: STUDENT PROFILE SUMMARY
         ========================================================================= */}
      <section id="section-profile" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentProfileSummary
          currentUser={currentUser}
          onUpdateUser={(updated) => login(updated)}
        />
      </section>

      {/* =========================================================================
          SECTION 7: RECENT ACTIVITY
         ========================================================================= */}
      <section id="section-activity" className="scroll-mt-40 sm:scroll-mt-48">
        <StudentRecentActivity activities={activities} />
      </section>

      {/* Digital Pass Modal */}
      <StudentBookingPassModal
        booking={selectedPassBooking}
        onClose={() => setSelectedPassBooking(null)}
      />
    </div>
  );
}
