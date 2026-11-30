"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { StudySpace, SpaceCategory, DemoUser, DemoBooking, TimeSlot } from "@/types";
import { DEMO_USERS, DEFAULT_TIME_SLOTS, SAMPLE_STUDY_SPACES } from "@/lib/sample-data";

interface AppContextType {
  currentUser: DemoUser | null;
  login: (user: DemoUser) => void;
  logout: () => void;
  favorites: string[];
  toggleFavorite: (spaceId: string) => void;
  isFavorite: (spaceId: string) => boolean;
  bookings: DemoBooking[];
  createBooking: (
    bookingData: Omit<DemoBooking, "id" | "createdAt" | "referenceCode" | "status" | "userName" | "userEmail">
  ) => DemoBooking | null;
  cancelBooking: (bookingId: string) => void;
  slotCapacities: Record<string, number>;
  timeSlots: TimeSlot[];
  activeCategoryFilter: SpaceCategory | null;
  setActiveCategoryFilter: (category: SpaceCategory | null) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  isSavedDrawerOpen: boolean;
  setSavedDrawerOpen: (open: boolean) => void;
  savedDrawerTab: "saved" | "bookings";
  setSavedDrawerTab: (tab: "saved" | "bookings") => void;
  bookingSpace: StudySpace | null;
  setBookingSpace: (space: StudySpace | null) => void;
  detailsSpace: StudySpace | null;
  setDetailsSpace: (space: StudySpace | null) => void;
  isHydrated: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial sample booking for realistic demonstration
const INITIAL_SAMPLE_BOOKINGS: DemoBooking[] = [
  {
    id: "booking-demo-1",
    referenceCode: "ST-2026-8941",
    spaceId: "space-2",
    spaceName: "Botanical Study Lounge",
    spaceCategory: "Public Lounge",
    spaceImageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    spaceAddress: "Road No. 12, Banjara Hills, Hyderabad",
    date: "Tomorrow",
    slotId: "slot-morning",
    slotLabel: "Morning Focus",
    timeRange: "09:00 AM – 01:00 PM",
    seats: 1,
    hourlyRate: 150,
    totalPrice: 600,
    status: "confirmed",
    createdAt: new Date().toISOString(),
    userName: "Alex Rivera",
    userEmail: "alex.rivera@university.edu",
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentUser, setCurrentUser] = useState<DemoUser | null>(null);
  const [favorites, setFavorites] = useState<string[]>(["space-1", "space-2"]);
  const [bookings, setBookings] = useState<DemoBooking[]>(INITIAL_SAMPLE_BOOKINGS);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<SpaceCategory | null>(null);

  // Modals & Drawers state
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isSavedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [savedDrawerTab, setSavedDrawerTab] = useState<"saved" | "bookings">("saved");
  const [bookingSpace, setBookingSpace] = useState<StudySpace | null>(null);
  const [detailsSpace, setDetailsSpace] = useState<StudySpace | null>(null);

  // Helper to initialize slot capacities from DEFAULT_TIME_SLOTS
  const getInitialSlotCapacities = (): Record<string, number> => {
    const caps: Record<string, number> = {};
    DEFAULT_TIME_SLOTS.forEach((s) => {
      caps[s.id] = s.remainingCapacity;
    });
    return caps;
  };

  // Time slots & dynamic capacity
  const [slotCapacities, setSlotCapacities] = useState<Record<string, number>>(getInitialSlotCapacities);

  // Synchronous refs to guarantee atomic, non-stale updates across concurrent/rapid operations
  const bookingsRef = useRef<DemoBooking[]>(INITIAL_SAMPLE_BOOKINGS);
  const slotCapacitiesRef = useRef<Record<string, number>>(getInitialSlotCapacities());
  const cancelledBookingIdsRef = useRef<Set<string>>(new Set());

  // LocalStorage Hydration
  useEffect(() => {
    setIsHydrated(true);
    try {
      const storedUser = localStorage.getItem("studyspot_user");
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }

      const storedFavs = localStorage.getItem("studyspot_favorites");
      if (storedFavs) {
        setFavorites(JSON.parse(storedFavs));
      }

      const storedBookings = localStorage.getItem("studyspot_bookings");
      if (storedBookings) {
        const parsedBookings = JSON.parse(storedBookings);
        setBookings(parsedBookings);
        bookingsRef.current = parsedBookings;
        if (Array.isArray(parsedBookings)) {
          parsedBookings.forEach((b: DemoBooking) => {
            if (b.status === "cancelled") {
              cancelledBookingIdsRef.current.add(b.id);
            }
          });
        }
      }

      const storedCaps = localStorage.getItem("studyspot_slot_capacities");
      if (storedCaps) {
        const parsedCaps = JSON.parse(storedCaps);
        setSlotCapacities(parsedCaps);
        slotCapacitiesRef.current = parsedCaps;
      }
    } catch {
      // Local storage unavailable or failed
    }
  }, []);

  const login = (user: DemoUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem("studyspot_user", JSON.stringify(user));
    } catch {
      // ignore
    }
    setAuthModalOpen(false);
  };

  const logout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem("studyspot_user");
    } catch {
      // ignore
    }
  };

  const toggleFavorite = (spaceId: string) => {
    const updated = favorites.includes(spaceId)
      ? favorites.filter((id) => id !== spaceId)
      : [...favorites, spaceId];
    setFavorites(updated);
    try {
      localStorage.setItem("studyspot_favorites", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const isFavorite = (spaceId: string) => favorites.includes(spaceId);

  // Helper to resolve slot ID
  const resolveSlotId = (slotId?: string, slotLabel?: string): string => {
    if (slotId && DEFAULT_TIME_SLOTS.some((s) => s.id === slotId)) {
      return slotId;
    }
    const matched = DEFAULT_TIME_SLOTS.find((s) => s.label === slotLabel || s.id === slotId);
    return matched ? matched.id : DEFAULT_TIME_SLOTS[0].id;
  };

  const createBooking = (
    bookingData: Omit<DemoBooking, "id" | "createdAt" | "referenceCode" | "status" | "userName" | "userEmail">
  ): DemoBooking | null => {
    const targetSlotId = resolveSlotId(bookingData.slotId, bookingData.slotLabel);
    // Read synchronous latest capacity from ref (never stale)
    const currentRemaining = slotCapacitiesRef.current[targetSlotId] ?? 0;

    // Overbooking prevention guard
    if (currentRemaining <= 0 || bookingData.seats > currentRemaining) {
      return null;
    }

    // Generate guaranteed unique reference code
    let referenceCode = "";
    const existingCodes = new Set(bookingsRef.current.map((b) => b.referenceCode));
    do {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const candidate = `ST-2026-${randomSuffix}`;
      if (!existingCodes.has(candidate)) {
        referenceCode = candidate;
        break;
      }
    } while (!referenceCode);

    const newBooking: DemoBooking = {
      ...bookingData,
      slotId: targetSlotId,
      id: `booking-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      referenceCode,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      userName: currentUser ? currentUser.name : "Guest Explorer",
      userEmail: currentUser ? currentUser.email : "guest@studyspot.demo",
    };

    // Synchronously update bookingsRef and schedule pure React state update
    const updatedBookings = [newBooking, ...bookingsRef.current];
    bookingsRef.current = updatedBookings;
    setBookings(updatedBookings);
    try {
      localStorage.setItem("studyspot_bookings", JSON.stringify(updatedBookings));
    } catch {
      // ignore
    }

    // Synchronously update slotCapacitiesRef and schedule pure React state update
    const newRemaining = Math.max(0, currentRemaining - bookingData.seats);
    const updatedCapacities = {
      ...slotCapacitiesRef.current,
      [targetSlotId]: newRemaining,
    };
    slotCapacitiesRef.current = updatedCapacities;
    setSlotCapacities(updatedCapacities);
    try {
      localStorage.setItem("studyspot_slot_capacities", JSON.stringify(updatedCapacities));
    } catch {
      // ignore
    }

    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    // 1. Guard against unknown or empty booking IDs
    if (!bookingId || typeof bookingId !== "string") {
      return;
    }

    // 2. Strict barrier: If already marked as cancelled in this session ref, exit immediately (No-Op)
    if (cancelledBookingIdsRef.current.has(bookingId)) {
      return;
    }

    // 3. Strict barrier: Target must exist in synchronous bookings ref and be currently confirmed
    const target = bookingsRef.current.find((b) => b.id === bookingId);
    if (!target || target.status !== "confirmed") {
      return;
    }

    // Immediately mark as cancelled in ref to prevent synchronous duplicate executions
    cancelledBookingIdsRef.current.add(bookingId);

    const targetSlotId = resolveSlotId(target.slotId, target.slotLabel);
    const seatsToRestore = target.seats;

    // 4. Synchronously update bookingsRef and schedule pure React state update
    const updatedBookings = bookingsRef.current.map((b) =>
      b.id === bookingId ? { ...b, status: "cancelled" as const } : b
    );
    bookingsRef.current = updatedBookings;
    setBookings(updatedBookings);
    try {
      localStorage.setItem("studyspot_bookings", JSON.stringify(updatedBookings));
    } catch {
      // ignore
    }

    // 5. Synchronously update slotCapacitiesRef (clamped strictly to slot maximum ceiling)
    if (targetSlotId && seatsToRestore > 0) {
      const defaultCap = DEFAULT_TIME_SLOTS.find((s) => s.id === targetSlotId)?.remainingCapacity ?? 20;
      // Read current capacity from synchronous ref (NEVER stale closure)
      const currentCap = slotCapacitiesRef.current[targetSlotId] ?? defaultCap;
      const restoredCap = Math.min(defaultCap, currentCap + seatsToRestore);

      const updatedCapacities = {
        ...slotCapacitiesRef.current,
        [targetSlotId]: restoredCap,
      };
      slotCapacitiesRef.current = updatedCapacities;
      setSlotCapacities(updatedCapacities);
      try {
        localStorage.setItem("studyspot_slot_capacities", JSON.stringify(updatedCapacities));
      } catch {
        // ignore
      }
    }
  };

  const timeSlots: TimeSlot[] = DEFAULT_TIME_SLOTS.map((s) => ({
    ...s,
    remainingCapacity: slotCapacities[s.id] !== undefined ? slotCapacities[s.id] : s.remainingCapacity,
  }));

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        favorites,
        toggleFavorite,
        isFavorite,
        bookings,
        createBooking,
        cancelBooking,
        slotCapacities,
        timeSlots,
        activeCategoryFilter,
        setActiveCategoryFilter,
        isAuthModalOpen,
        setAuthModalOpen,
        isSavedDrawerOpen,
        setSavedDrawerOpen,
        savedDrawerTab,
        setSavedDrawerTab,
        bookingSpace,
        setBookingSpace,
        detailsSpace,
        setDetailsSpace,
        isHydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
