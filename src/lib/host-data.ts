import { HostListingSubmission, HostActivityEvent, DemoBooking } from "@/types";

export const HOST_SUBMISSIONS_KEY = "studyspot_host_submissions";
export const HOST_ACTIVITY_KEY = "studyspot_host_activity";

// Flagship listing owned by demo host persona Elena Vance
export const INITIAL_HOST_LISTINGS: HostListingSubmission[] = [
  {
    id: "space-2",
    referenceCode: "LST-2026-1001",
    status: "approved",
    submittedAt: "2026-11-20T10:30:00.000Z",
    hostId: "user-host",
    hostName: "Elena Vance",
    hostEmail: "elena@botanical-lounge.com",
    name: "Botanical Study Lounge",
    tagline: "Sunlit biophilic studio with indoor greenery & artisan teas",
    description: "An architectural urban sanctuary surrounded by living moss walls, floor-to-ceiling glass, and ergonomic natural wood workstations. Perfect for reflective study, thesis drafting, and laptop work.",
    address: "Road No. 12, Banjara Hills",
    neighborhood: "Banjara Hills",
    city: "Hyderabad",
    contactName: "Elena Vance",
    contactEmail: "elena@botanical-lounge.com",
    contactPhone: "+91 98490 12345",
    category: "Public Lounge",
    noiseLevel: "Quiet",
    wifiSpeedMbps: 250,
    hasAirConditioning: true,
    powerOutlets: "Abundant",
    amenities: ["Wi-Fi", "Charging Outlets", "Food & Drinks", "AC", "Restrooms", "Parking", "Private Rooms"],
    photos: [
      {
        id: "p-botanical-cover",
        name: "Botanical Lounge Main Atrium",
        size: 512000,
        dataUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        isCover: true,
      },
    ],
    openingTime: "07:30 AM",
    closingTime: "10:00 PM",
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    totalSeats: 55,
    availableSeats: 20,
    hourlyRate: 150,
  },
];

// Load listings from localStorage, falling back to initial default
export function getHostListings(): HostListingSubmission[] {
  if (typeof window === "undefined") return INITIAL_HOST_LISTINGS;
  try {
    const raw = localStorage.getItem(HOST_SUBMISSIONS_KEY);
    if (!raw) {
      localStorage.setItem(HOST_SUBMISSIONS_KEY, JSON.stringify(INITIAL_HOST_LISTINGS));
      return INITIAL_HOST_LISTINGS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      // Ensure Elena Vance's flagship listing (Botanical Study Lounge) is always present
      const hasFlagship = parsed.some(
        (l: HostListingSubmission) => l.id === "space-2" || l.name.toLowerCase().includes("botanical")
      );
      if (!hasFlagship) {
        const merged = [INITIAL_HOST_LISTINGS[0], ...parsed];
        localStorage.setItem(HOST_SUBMISSIONS_KEY, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    }
    // If empty array, seed with initial listing
    localStorage.setItem(HOST_SUBMISSIONS_KEY, JSON.stringify(INITIAL_HOST_LISTINGS));
    return INITIAL_HOST_LISTINGS;
  } catch {
    return INITIAL_HOST_LISTINGS;
  }
}

// Save listings to localStorage
export function saveHostListings(listings: HostListingSubmission[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(HOST_SUBMISSIONS_KEY, JSON.stringify(listings));
  } catch {
    // ignore
  }
}

// Generate activity history derived strictly from actual listings & bookings
export function getDerivedActivityEvents(
  listings: HostListingSubmission[],
  bookings: DemoBooking[]
): HostActivityEvent[] {
  const events: HostActivityEvent[] = [];

  // Add listing events
  listings.forEach((listing) => {
    events.push({
      id: `act-list-${listing.id}`,
      type: "listing_submitted",
      title: `Listing Created: ${listing.name}`,
      description: `Registered as ${listing.category} in ${listing.neighborhood} (${listing.referenceCode})`,
      timestamp: listing.submittedAt,
      badgeLabel: listing.status === "approved" ? "Approved" : listing.status === "rejected" ? "Rejected" : "Pending",
      referenceId: listing.referenceCode,
    });
  });

  // Add booking events for host spaces
  bookings.forEach((booking) => {
    events.push({
      id: `act-book-${booking.id}`,
      type: booking.status === "confirmed" ? "booking_received" : "booking_cancelled",
      title: booking.status === "confirmed" ? `New Booking: ${booking.spaceName}` : `Booking Cancelled: ${booking.spaceName}`,
      description: `${booking.userName} reserved ${booking.seats} desk (${booking.timeRange}) • ₹${booking.totalPrice} Paid (Demo)`,
      timestamp: booking.createdAt,
      badgeLabel: booking.status === "confirmed" ? "Confirmed" : "Cancelled",
      referenceId: booking.referenceCode,
    });
  });

  // Sort descending by timestamp
  return events.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}
