// scripts/test-concurrent-cancellation.js
// Independent verification script for StudySpot concurrent booking & cancellation safety

const assert = require("assert");

// Mock LocalStorage
class MockLocalStorage {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return this.store[key] ?? null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

const mockStorage = new MockLocalStorage();
global.localStorage = mockStorage;

// Slot configurations
const DEFAULT_TIME_SLOTS = [
  { id: "slot-morning", label: "Morning Pass", defaultCapacity: 12 },
  { id: "slot-afternoon", label: "Afternoon Pass", defaultCapacity: 16 },
  { id: "slot-evening", label: "Evening Pass", defaultCapacity: 14 },
  { id: "slot-night", label: "Night Owl Pass", defaultCapacity: 8 },
];

function getInitialSlotCapacities() {
  const caps = {};
  DEFAULT_TIME_SLOTS.forEach((slot) => {
    caps[slot.id] = slot.defaultCapacity;
  });
  return caps;
}

// Simulator for AppContext's synchronized ref-based state engine
class StudySpotAppContextSimulator {
  constructor() {
    this.storageKeyBookings = "studyspot_bookings";
    this.storageKeyCapacities = "studyspot_slot_capacities";
    this.defaultCapacities = getInitialSlotCapacities();

    // Synchronous memory refs (matching src/context/app-context.tsx)
    this.bookingsRef = [];
    this.slotCapacitiesRef = { ...this.defaultCapacities };
    this.cancelledBookingIdsRef = new Set();

    // Simulated React state
    this.bookingsState = [];
    this.slotCapacitiesState = { ...this.defaultCapacities };

    // Load from storage if present (simulating page reload/hydration)
    const storedBookings = mockStorage.getItem(this.storageKeyBookings);
    if (storedBookings) {
      try {
        this.bookingsRef = JSON.parse(storedBookings);
        this.bookingsState = [...this.bookingsRef];
        this.bookingsRef.forEach((b) => {
          if (b.status === "cancelled") {
            this.cancelledBookingIdsRef.add(b.id);
          }
        });
      } catch (e) {}
    }

    const storedCapacities = mockStorage.getItem(this.storageKeyCapacities);
    if (storedCapacities) {
      try {
        this.slotCapacitiesRef = JSON.parse(storedCapacities);
        this.slotCapacitiesState = { ...this.slotCapacitiesRef };
      } catch (e) {}
    }
  }

  createBooking(bookingData) {
    const slotId = bookingData.slotId || "slot-morning";
    const seats = bookingData.seats || 1;
    const currentCap = this.slotCapacitiesRef[slotId] ?? (this.defaultCapacities[slotId] || 10);

    if (currentCap < seats) {
      return { success: false, reason: "insufficient_capacity" };
    }

    const newCap = currentCap - seats;
    this.slotCapacitiesRef[slotId] = newCap;
    this.slotCapacitiesState = { ...this.slotCapacitiesRef };

    const newBooking = {
      id: `booking-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      referenceNumber: `ST-${Date.now().toString().slice(-4)}`,
      spaceId: bookingData.spaceId || "space-1",
      spaceName: bookingData.spaceName || "Minimal Study Lab",
      slotId,
      slotLabel: bookingData.slotLabel || "Morning Pass",
      seats,
      totalAmount: (bookingData.pricePerHour || 150) * seats,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    this.bookingsRef = [newBooking, ...this.bookingsRef];
    this.bookingsState = [...this.bookingsRef];

    mockStorage.setItem(this.storageKeyBookings, JSON.stringify(this.bookingsRef));
    mockStorage.setItem(this.storageKeyCapacities, JSON.stringify(this.slotCapacitiesRef));

    return { success: true, booking: newBooking };
  }

  cancelBooking(bookingId) {
    // 1. Guard against duplicate cancellations using synchronized Set ref
    if (this.cancelledBookingIdsRef.has(bookingId)) {
      return { executed: false, reason: "already_cancelled_in_ref" };
    }

    // 2. Locate target booking synchronously
    const target = this.bookingsRef.find((b) => b.id === bookingId);
    if (!target) {
      return { executed: false, reason: "not_found" };
    }

    if (target.status !== "confirmed") {
      this.cancelledBookingIdsRef.add(bookingId);
      return { executed: false, reason: "not_confirmed" };
    }

    // Mark as cancelled synchronously
    this.cancelledBookingIdsRef.add(bookingId);

    const slotId = target.slotId;
    const seatsToRestore = target.seats || 1;
    const defaultCap = this.defaultCapacities[slotId] ?? 12;

    // Synchronously update capacity ref
    const currentCap = this.slotCapacitiesRef[slotId] ?? 0;
    const restoredCap = Math.min(defaultCap, currentCap + seatsToRestore);
    this.slotCapacitiesRef[slotId] = restoredCap;

    // Update bookings ref
    this.bookingsRef = this.bookingsRef.map((b) =>
      b.id === bookingId ? { ...b, status: "cancelled" } : b
    );

    // Synchronize React state
    this.slotCapacitiesState = { ...this.slotCapacitiesRef };
    this.bookingsState = [...this.bookingsRef];

    // Persist to localStorage synchronously
    mockStorage.setItem(this.storageKeyBookings, JSON.stringify(this.bookingsRef));
    mockStorage.setItem(this.storageKeyCapacities, JSON.stringify(this.slotCapacitiesRef));

    return { executed: true, seatsRestored: seatsToRestore, newCapacity: restoredCap };
  }

  getGrossRevenue() {
    return this.bookingsRef
      .filter((b) => b.status === "confirmed")
      .reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  }

  getCapacity(slotId) {
    return this.slotCapacitiesRef[slotId];
  }
}

console.log("================================================================================");
console.log("   STUDYSPOT AUDIT: CONCURRENT BOOKING CAPACITY SAFETY & IDEMPOTENCY TEST       ");
console.log("================================================================================\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 1: Booking A (2 seats) + Booking B (3 seats) -> Cancel A, then Cancel B
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 1: Cancel Booking A (2 seats), then Cancel Booking B (3 seats) ---");
mockStorage.clear();
let ctx1 = new StudySpotAppContextSimulator();
assert.strictEqual(ctx1.getCapacity("slot-morning"), 12, "Initial capacity must be 12");
console.log(`[1.1] Initial slot-morning capacity: ${ctx1.getCapacity("slot-morning")}`);

const resA1 = ctx1.createBooking({ slotId: "slot-morning", seats: 2, pricePerHour: 200 });
const resB1 = ctx1.createBooking({ slotId: "slot-morning", seats: 3, pricePerHour: 200 });
assert(resA1.success && resB1.success, "Bookings A and B must succeed");
console.log(`[1.2] Booking A created: 2 seats (Ref: ${resA1.booking.referenceNumber})`);
console.log(`[1.3] Booking B created: 3 seats (Ref: ${resB1.booking.referenceNumber})`);
console.log(`[1.4] Remaining capacity: ${ctx1.getCapacity("slot-morning")}`);
assert.strictEqual(ctx1.getCapacity("slot-morning"), 7, "Remaining capacity must be 7");
assert.strictEqual(ctx1.getGrossRevenue(), 1000, "Gross revenue should be 2*200 + 3*200 = 1000");

// Rapid succession cancellations (same execution cycle)
console.log("[1.5] Executing rapid cancellation: Cancel A, then immediately Cancel B...");
const cancelA1 = ctx1.cancelBooking(resA1.booking.id);
const cancelB1 = ctx1.cancelBooking(resB1.booking.id);

console.log(`      Cancel A result: seats restored = ${cancelA1.seatsRestored}, capacity = ${cancelA1.newCapacity}`);
console.log(`      Cancel B result: seats restored = ${cancelB1.seatsRestored}, capacity = ${cancelB1.newCapacity}`);
console.log(`[1.6] Final slot-morning capacity: ${ctx1.getCapacity("slot-morning")}`);
assert.strictEqual(ctx1.getCapacity("slot-morning"), 12, "Final capacity must be exactly 12");
assert.strictEqual(ctx1.getGrossRevenue(), 0, "Host revenue must be 0 after both cancellations");
console.log(">>> SCENARIO 1 PASSED: Capacity accurately restored to 12. Host revenue = 0.\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 2: Reversed Cancellation Order -> Cancel Booking B (3 seats), then Cancel Booking A (2 seats)
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 2: Reversed Order: Cancel B (3 seats), then Cancel A (2 seats) ---");
mockStorage.clear();
let ctx2 = new StudySpotAppContextSimulator();
assert.strictEqual(ctx2.getCapacity("slot-morning"), 12);

const resA2 = ctx2.createBooking({ slotId: "slot-morning", seats: 2, pricePerHour: 150 });
const resB2 = ctx2.createBooking({ slotId: "slot-morning", seats: 3, pricePerHour: 150 });
assert.strictEqual(ctx2.getCapacity("slot-morning"), 7);
console.log(`[2.1] Bookings created. Capacity: ${ctx2.getCapacity("slot-morning")}, Revenue: ${ctx2.getGrossRevenue()}`);

console.log("[2.2] Executing rapid cancellation: Cancel B first, then Cancel A...");
const cancelB2 = ctx2.cancelBooking(resB2.booking.id);
const cancelA2 = ctx2.cancelBooking(resA2.booking.id);

console.log(`      Cancel B result: seats restored = ${cancelB2.seatsRestored}, capacity = ${cancelB2.newCapacity}`);
console.log(`      Cancel A result: seats restored = ${cancelA2.seatsRestored}, capacity = ${cancelA2.newCapacity}`);
console.log(`[2.3] Final slot-morning capacity: ${ctx2.getCapacity("slot-morning")}`);
assert.strictEqual(ctx2.getCapacity("slot-morning"), 12, "Final capacity must be exactly 12");
assert.strictEqual(ctx2.getGrossRevenue(), 0, "Host revenue must be 0");
console.log(">>> SCENARIO 2 PASSED: Reversed cancellation order accurately restored capacity to 12.\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 3: Rapid Duplicate Cancellation of the Same Booking
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 3: Two Rapid Cancellation Calls for the Same Booking ---");
mockStorage.clear();
let ctx3 = new StudySpotAppContextSimulator();
const resA3 = ctx3.createBooking({ slotId: "slot-morning", seats: 2 });
assert.strictEqual(ctx3.getCapacity("slot-morning"), 10);

console.log("[3.1] Calling cancelBooking(resA3) call 1...");
const dup1 = ctx3.cancelBooking(resA3.booking.id);
console.log(`      Call 1: executed = ${dup1.executed}, capacity = ${ctx3.getCapacity("slot-morning")}`);
assert.strictEqual(dup1.executed, true);
assert.strictEqual(ctx3.getCapacity("slot-morning"), 12);

console.log("[3.2] Calling cancelBooking(resA3) call 2 immediately (same tick)...");
const dup2 = ctx3.cancelBooking(resA3.booking.id);
console.log(`      Call 2: executed = ${dup2.executed}, reason = ${dup2.reason}, capacity = ${ctx3.getCapacity("slot-morning")}`);
assert.strictEqual(dup2.executed, false);
assert.strictEqual(dup2.reason, "already_cancelled_in_ref");
assert.strictEqual(ctx3.getCapacity("slot-morning"), 12, "Capacity must NOT increase past default cap (12)");
console.log(">>> SCENARIO 3 PASSED: Duplicate cancellation blocked by idempotency barrier.\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 4: Two Different Bookings Cancelled in the Same Event Cycle (Batch / Promise.all)
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 4: Two Bookings Cancelled in Same Microtask / Event Cycle ---");
mockStorage.clear();
let ctx4 = new StudySpotAppContextSimulator();
const resA4 = ctx4.createBooking({ slotId: "slot-morning", seats: 4 });
const resB4 = ctx4.createBooking({ slotId: "slot-morning", seats: 5 });
assert.strictEqual(ctx4.getCapacity("slot-morning"), 3); // 12 - 4 - 5 = 3

console.log(`[4.1] Initial capacity: 12, After reserving 4 + 5 = 9 seats, remaining: ${ctx4.getCapacity("slot-morning")}`);
// Simulate synchronous batching
const batchResults = [resA4.booking.id, resB4.booking.id].map((id) => ctx4.cancelBooking(id));
console.log(`[4.2] Batch cancel results:`, batchResults);
assert.strictEqual(ctx4.getCapacity("slot-morning"), 12);
console.log(`[4.3] Capacity after same-cycle batch: ${ctx4.getCapacity("slot-morning")}`);
console.log(">>> SCENARIO 4 PASSED: Batch in single event tick correctly restores all seats to 12.\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 5: Page Refresh / LocalStorage Hydration Verification
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 5: Page Refresh & LocalStorage Persistence Check ---");
// Simulate refreshing the page by instantiating a new simulator from the existing mockStorage
const ctxRefreshed = new StudySpotAppContextSimulator();
console.log(`[5.1] Refreshed context slot-morning capacity: ${ctxRefreshed.getCapacity("slot-morning")}`);
assert.strictEqual(ctxRefreshed.getCapacity("slot-morning"), 12);

const persistedBookings = ctxRefreshed.bookingsState;
console.log(`[5.2] Refreshed bookings count: ${persistedBookings.length}`);
persistedBookings.forEach((b) => {
  console.log(`      Booking ${b.id} status: ${b.status}`);
  assert.strictEqual(b.status, "cancelled", "All bookings in scenario must be cancelled");
});

console.log("[5.3] Attempting cancellation on refreshed context for previously cancelled booking...");
const cancelOnRefreshed = ctxRefreshed.cancelBooking(persistedBookings[0].id);
console.log(`      Result: executed = ${cancelOnRefreshed.executed}, reason = ${cancelOnRefreshed.reason}`);
assert.strictEqual(cancelOnRefreshed.executed, false);
assert.strictEqual(ctxRefreshed.getCapacity("slot-morning"), 12);
console.log(">>> SCENARIO 5 PASSED: LocalStorage rehydration maintains consistent state and idempotency.\n");

// -----------------------------------------------------------------------------------------
// SCENARIO 6: Host Revenue Verification with Mixed Bookings
// -----------------------------------------------------------------------------------------
console.log("--- TEST SCENARIO 6: Host Revenue with Mixed Confirmed & Cancelled Bookings ---");
mockStorage.clear();
let ctx6 = new StudySpotAppContextSimulator();
const active1 = ctx6.createBooking({ slotId: "slot-afternoon", seats: 2, pricePerHour: 250 }); // 500
const toCancel = ctx6.createBooking({ slotId: "slot-morning", seats: 3, pricePerHour: 300 }); // 900
const active2 = ctx6.createBooking({ slotId: "slot-evening", seats: 1, pricePerHour: 180 }); // 180

console.log(`[6.1] Gross revenue before cancellation: ₹${ctx6.getGrossRevenue()}`);
assert.strictEqual(ctx6.getGrossRevenue(), 500 + 900 + 180);

ctx6.cancelBooking(toCancel.booking.id);
console.log(`[6.2] Gross revenue after cancelling 900 booking: ₹${ctx6.getGrossRevenue()}`);
assert.strictEqual(ctx6.getGrossRevenue(), 500 + 180);
console.log(">>> SCENARIO 6 PASSED: Cancelled bookings strictly excluded from host revenue.\n");

console.log("================================================================================");
console.log("                     ALL 6 CONCURRENT AUDIT SCENARIOS PASSED!                   ");
console.log("================================================================================");
