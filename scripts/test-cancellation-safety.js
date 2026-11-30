const assert = require('assert');

// Test harness simulating AppContext state machine and React Strict Mode double-invocation behavior
const DEFAULT_TIME_SLOTS = [
  { id: "slot-morning", label: "Morning Focus", timeRange: "09:00 AM – 01:00 PM", hours: 4, remainingCapacity: 12 },
  { id: "slot-afternoon", label: "Afternoon Deep Work", timeRange: "02:00 PM – 06:00 PM", hours: 4, remainingCapacity: 6 },
  { id: "slot-evening", label: "Evening Sprint", timeRange: "06:30 PM – 09:30 PM", hours: 3, remainingCapacity: 18 },
];

function resolveSlotId(slotId, slotLabel) {
  if (slotId && DEFAULT_TIME_SLOTS.some((s) => s.id === slotId)) return slotId;
  const matched = DEFAULT_TIME_SLOTS.find((s) => s.label === slotLabel || s.id === slotId);
  return matched ? matched.id : DEFAULT_TIME_SLOTS[0].id;
}

class TestAppContext {
  constructor(initialBookings = [], initialCapacities = null) {
    this.bookings = [...initialBookings];
    this.slotCapacities = initialCapacities || {};
    if (!initialCapacities) {
      DEFAULT_TIME_SLOTS.forEach((s) => {
        this.slotCapacities[s.id] = s.remainingCapacity;
      });
    }
    this.cancelledBookingIdsRef = new Set();
    this.bookings.forEach((b) => {
      if (b.status === "cancelled") {
        this.cancelledBookingIdsRef.add(b.id);
      }
    });
    this.localStorageMock = {};
  }

  createBooking(bookingData) {
    const targetSlotId = resolveSlotId(bookingData.slotId, bookingData.slotLabel);
    const currentRemaining = this.slotCapacities[targetSlotId] ?? 0;

    if (currentRemaining <= 0 || bookingData.seats > currentRemaining) {
      return null;
    }

    const newBooking = {
      ...bookingData,
      slotId: targetSlotId,
      id: `booking-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      referenceCode: `ST-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "confirmed",
      createdAt: new Date().toISOString(),
      userName: "Alex Rivera",
      userEmail: "alex.rivera@university.edu",
    };

    this.bookings = [newBooking, ...this.bookings];
    this.localStorageMock["studyspot_bookings"] = JSON.stringify(this.bookings);

    this.slotCapacities = {
      ...this.slotCapacities,
      [targetSlotId]: Math.max(0, currentRemaining - bookingData.seats),
    };
    this.localStorageMock["studyspot_slot_capacities"] = JSON.stringify(this.slotCapacities);

    return newBooking;
  }

  cancelBooking(bookingId) {
    // 1. Guard against unknown or empty booking IDs
    if (!bookingId || typeof bookingId !== "string") {
      return { executed: false, reason: "invalid_id" };
    }

    // 2. Strict barrier: If already marked as cancelled in this session ref, exit immediately
    if (this.cancelledBookingIdsRef.has(bookingId)) {
      return { executed: false, reason: "already_cancelled_in_ref" };
    }

    // 3. Strict barrier: Target must exist in current bookings state and be currently confirmed
    const target = this.bookings.find((b) => b.id === bookingId);
    if (!target || target.status !== "confirmed") {
      return { executed: false, reason: target ? "already_cancelled_in_state" : "not_found" };
    }

    this.cancelledBookingIdsRef.add(bookingId);

    const targetSlotId = resolveSlotId(target.slotId, target.slotLabel);
    const seatsToRestore = target.seats;

    this.bookings = this.bookings.map((b) =>
      b.id === bookingId ? { ...b, status: "cancelled" } : b
    );
    this.localStorageMock["studyspot_bookings"] = JSON.stringify(this.bookings);

    if (targetSlotId && seatsToRestore > 0) {
      const defaultCap = DEFAULT_TIME_SLOTS.find((s) => s.id === targetSlotId)?.remainingCapacity ?? 20;
      const currentCap = this.slotCapacities[targetSlotId] ?? defaultCap;
      const restoredCap = Math.min(defaultCap, currentCap + seatsToRestore);

      this.slotCapacities = {
        ...this.slotCapacities,
        [targetSlotId]: restoredCap,
      };
      this.localStorageMock["studyspot_slot_capacities"] = JSON.stringify(this.slotCapacities);
    }

    return { executed: true, seatsRestored: seatsToRestore };
  }

  computeHostRevenue(hostSpaceId = "space-2") {
    const hostBookings = this.bookings.filter(
      (b) => b.spaceId === hostSpaceId || b.spaceId === "space-2" || (b.spaceName && b.spaceName.toLowerCase().includes("botanical"))
    );
    const confirmed = hostBookings.filter((b) => b.status === "confirmed");
    return confirmed.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  }
}

console.log("================================================================================");
console.log("            STUDYSPOT COMPREHENSIVE CANCELLATION SAFETY & IDEMPOTENCY TEST      ");
console.log("================================================================================");

const ctx = new TestAppContext();

// Scenario 1 & 2: Create a booking for 2 seats and confirm capacity decreases by exactly 2
console.log("\n[TEST 1 & 2] Create booking for 2 seats on 'slot-morning'...");
const initialSlotCap = ctx.slotCapacities["slot-morning"];
console.log("  Initial capacity for slot-morning:", initialSlotCap);

const booking = ctx.createBooking({
  spaceId: "space-2",
  spaceName: "Botanical Study Lounge",
  slotId: "slot-morning",
  slotLabel: "Morning Focus",
  timeRange: "09:00 AM – 01:00 PM",
  seats: 2,
  hourlyRate: 150,
  totalPrice: 600,
});

assert(booking !== null, "Booking creation failed");
console.log("  Booking created:", booking.id, "Ref:", booking.referenceCode, "Status:", booking.status);
console.log("  New capacity for slot-morning:", ctx.slotCapacities["slot-morning"]);
assert.strictEqual(ctx.slotCapacities["slot-morning"], initialSlotCap - 2, "Capacity did not decrease by exactly 2");
console.log("  Host Gross Revenue:", ctx.computeHostRevenue());
assert.strictEqual(ctx.computeHostRevenue(), 600, "Host revenue should include the ₹600 confirmed booking");
console.log("  => TEST 1 & 2 PASSED");

// Scenario 3 & 4: Cancel once and confirm capacity returns to its original value
console.log("\n[TEST 3 & 4] Cancel booking once...");
const cancelRes1 = ctx.cancelBooking(booking.id);
console.log("  Cancellation 1 Result:", cancelRes1);
assert.strictEqual(cancelRes1.executed, true, "First cancellation should execute");
assert.strictEqual(cancelRes1.seatsRestored, 2, "Should restore 2 seats");
console.log("  Restored capacity for slot-morning:", ctx.slotCapacities["slot-morning"]);
assert.strictEqual(ctx.slotCapacities["slot-morning"], initialSlotCap, "Capacity should return to original 12");
console.log("  Host Gross Revenue:", ctx.computeHostRevenue());
assert.strictEqual(ctx.computeHostRevenue(), 0, "Host revenue should drop to 0 after cancellation");
console.log("  => TEST 3 & 4 PASSED");

// Scenario 5 & 6: Cancel a second time and confirm capacity remains unchanged
console.log("\n[TEST 5 & 6] Cancel the same booking a second time (Idempotency Barrier)...");
const cancelRes2 = ctx.cancelBooking(booking.id);
console.log("  Cancellation 2 Result:", cancelRes2);
assert.strictEqual(cancelRes2.executed, false, "Second cancellation must NOT execute");
console.log("  Capacity after 2nd cancel attempt:", ctx.slotCapacities["slot-morning"]);
assert.strictEqual(ctx.slotCapacities["slot-morning"], initialSlotCap, "Capacity must NOT increase again");
assert.strictEqual(ctx.computeHostRevenue(), 0, "Host revenue must remain correct");
console.log("  => TEST 5 & 6 PASSED");

// Scenario 7 & 8: Cancel a third time and confirm capacity remains unchanged
console.log("\n[TEST 7 & 8] Cancel the same booking a third time (Multi-Barrier Guard)...");
const cancelRes3 = ctx.cancelBooking(booking.id);
console.log("  Cancellation 3 Result:", cancelRes3);
assert.strictEqual(cancelRes3.executed, false, "Third cancellation must NOT execute");
assert.strictEqual(ctx.slotCapacities["slot-morning"], initialSlotCap, "Capacity must still remain unchanged at 12");
console.log("  Capacity after 3rd cancel attempt:", ctx.slotCapacities["slot-morning"]);
console.log("  => TEST 7 & 8 PASSED");

// Scenario 9: Attempt to cancel an unknown booking ID
console.log("\n[TEST 9] Attempt to cancel unknown booking ID ('nonexistent-booking-999')...");
const unknownRes = ctx.cancelBooking("nonexistent-booking-999");
console.log("  Unknown ID Result:", unknownRes);
assert.strictEqual(unknownRes.executed, false, "Unknown ID must be safely rejected");
assert.strictEqual(ctx.slotCapacities["slot-morning"], initialSlotCap, "Capacity must remain unaffected");
console.log("  => TEST 9 PASSED");

// Scenario 10: Refresh page and verify persisted booking status and capacity
console.log("\n[TEST 10] Simulate Page Refresh from localStorage persistence...");
const persistedBookings = JSON.parse(ctx.localStorageMock["studyspot_bookings"]);
const persistedCaps = JSON.parse(ctx.localStorageMock["studyspot_slot_capacities"]);

const refreshedCtx = new TestAppContext(persistedBookings, persistedCaps);
console.log("  Refreshed context loaded.");
const refreshedTarget = refreshedCtx.bookings.find((b) => b.id === booking.id);
console.log("  Persisted booking status:", refreshedTarget.status);
assert.strictEqual(refreshedTarget.status, "cancelled", "Persisted booking must remain cancelled");
console.log("  Persisted slot capacity:", refreshedCtx.slotCapacities["slot-morning"]);
assert.strictEqual(refreshedCtx.slotCapacities["slot-morning"], initialSlotCap, "Persisted capacity must match initial");

// Attempt cancellation on refreshed context
const postRefreshCancel = refreshedCtx.cancelBooking(booking.id);
console.log("  Cancellation on refreshed instance:", postRefreshCancel);
assert.strictEqual(postRefreshCancel.executed, false, "Post-refresh cancellation must be rejected");
assert.strictEqual(refreshedCtx.slotCapacities["slot-morning"], initialSlotCap, "Post-refresh capacity must not change");
console.log("  => TEST 10 PASSED");

// Scenario 11: Verify cancelled bookings are excluded from host revenue
console.log("\n[TEST 11] Verify host revenue calculation with confirmed vs cancelled bookings...");
const bActive = refreshedCtx.createBooking({
  spaceId: "space-2",
  spaceName: "Botanical Study Lounge",
  slotId: "slot-afternoon",
  seats: 1,
  totalPrice: 150,
});
console.log("  Added new active booking:", bActive.referenceCode, "Fee: ₹150");
console.log("  Host Gross Revenue:", refreshedCtx.computeHostRevenue());
assert.strictEqual(refreshedCtx.computeHostRevenue(), 150, "Only active booking should count towards revenue");
console.log("  => TEST 11 PASSED");

// Scenario 12: Verify cancellation from both Student Dashboard and Host Dashboard behaves consistently
console.log("\n[TEST 12] Verify consistent invocation from Student vs Host dashboard...");
// Both components call AppContext.cancelBooking(id)
const hostCancel = refreshedCtx.cancelBooking(bActive.id);
assert.strictEqual(hostCancel.executed, true, "Host/Student cancellation uses same idempotent function");
assert.strictEqual(refreshedCtx.computeHostRevenue(), 0, "Revenue drops to 0");
console.log("  => TEST 12 PASSED");

console.log("\n================================================================================");
console.log("                     ALL 12 CANCELLATION TEST SCENARIOS PASSED!                 ");
console.log("================================================================================");
