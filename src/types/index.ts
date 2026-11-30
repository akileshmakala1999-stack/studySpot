// Core types for StudySpot – Smart Study Space Finder

export type NoiseLevel = "Silent" | "Quiet" | "Moderate" | "Energetic" | "Lively";
export type SpaceCategory = "Library" | "Café" | "Coworking" | "Public Lounge";
export type BudgetTier = "Free" | "Budget" | "Moderate" | "Premium";

export interface StudySpace {
  id: string;
  name: string;
  tagline: string;
  category: SpaceCategory;
  address: string;
  neighborhood: string;
  city: string;
  state?: string;
  googleMapsUrl?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  indicativePrice: string;
  hourlyRate: number; // in INR (₹)
  budgetTier: BudgetTier;
  noiseLevel: NoiseLevel;
  wifiSpeed: string;
  wifiSpeedMbps: number;
  seatingCapacity: number;
  powerOutlets: "Available" | "Abundant" | "Limited";
  amenities: string[];
  rating: number; // 1.0 to 5.0
  reviewsCount: number;
  imageUrl: string;
  description?: string;
  openingHours?: string;
  featured?: boolean;
  demoBadge?: string;
}

export interface StudyMood {
  id: string;
  label: string;
  description: string;
  iconName: string;
  recommendedCategory: SpaceCategory;
}

export interface SpaceCategoryCard {
  id: string;
  title: string;
  description: string;
  countLabel: string;
  imageUrl: string;
}

// Demo Authentication Types
export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: "student" | "host";
  avatar: string;
  institutionOrCompany?: string;
}

// Demo Booking Types
export interface TimeSlot {
  id: string;
  label: string;
  timeRange: string;
  hours: number;
  remainingCapacity: number;
}

export interface DemoBooking {
  id: string;
  referenceCode: string;
  spaceId: string;
  spaceName: string;
  spaceCategory: SpaceCategory;
  spaceImageUrl: string;
  spaceAddress: string;
  date: string;
  slotId: string;
  slotLabel: string;
  timeRange: string;
  seats: number;
  hourlyRate: number;
  totalPrice: number;
  status: "confirmed" | "cancelled";
  createdAt: string;
  userName: string;
  userEmail: string;
}

// Space Host Listing Wizard Types (Phase 4)
export interface HostUploadedPhoto {
  id: string;
  name: string;
  size: number;
  dataUrl: string;
  isCover?: boolean;
}

export interface HostListingForm {
  // Step 1: Venue Details
  name: string;
  tagline: string;
  description: string;
  address: string;
  neighborhood: string;
  city: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;

  // Step 2: Space Type & Amenities
  category: SpaceCategory;
  noiseLevel: NoiseLevel;
  wifiSpeedMbps: number;
  hasAirConditioning: boolean;
  powerOutlets: "Available" | "Abundant" | "Limited";
  amenities: string[];

  // Step 3: Photos
  photos: HostUploadedPhoto[];

  // Step 4: Hours, Capacity & Pricing
  openingTime: string;
  closingTime: string;
  availableDays: string[];
  totalSeats: number;
  availableSeats: number;
  hourlyRate: number; // in INR (₹)
}

export interface HostListingSubmission extends HostListingForm {
  id: string;
  referenceCode: string;
  status: "pending_approval" | "approved" | "rejected";
  submittedAt: string;
  hostId: string;
  hostName: string;
  hostEmail: string;
}

// Host Dashboard Types (Phase 5)
export interface HostActivityEvent {
  id: string;
  type: "listing_submitted" | "listing_status_changed" | "listing_updated" | "booking_received" | "booking_cancelled";
  title: string;
  description: string;
  timestamp: string;
  badgeLabel?: string;
  referenceId?: string;
}

// Student Dashboard Types (Phase 6)
export interface StudentActivityEvent {
  id: string;
  type: "booking_created" | "booking_cancelled" | "space_saved" | "space_removed" | "profile_updated";
  title: string;
  description: string;
  timestamp: string;
  badgeLabel?: string;
  referenceId?: string;
}
