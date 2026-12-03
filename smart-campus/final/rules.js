// Booking / availability rules (AC1-AC5). No UI code here.
const DAY_END = 1440;
const MAX_DURATION = 120;

// Returns a list of reasons; empty list means the request is valid.
function validateRequest(start, end, now, blocked, existing) {
  const reasons = [];
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    return ["Start and end must be whole minutes."];
  }
  if (start < 0 || end > DAY_END) reasons.push(`Times must be between 0 and ${DAY_END}.`);
  if (start >= end) reasons.push("End must be after start.");
  if (start <= now) reasons.push(`Start must be after now (${now}).`);
  if (end - start > MAX_DURATION) reasons.push(`Maximum duration is ${MAX_DURATION} minutes.`);
  if (blocked) reasons.push("Room is blocked.");
  if (existing.some(([s, e]) => start < e && s < end)) reasons.push("Overlaps an existing booking.");
  return reasons;
}

function canBook(start, end, now, blocked, existing) {
  return validateRequest(start, end, now, blocked, existing).length === 0;
}

// Check a specific room using ONLY that room's own bookings (F3, F5).
function checkRoom(room, start, end, now) {
  const reasons = validateRequest(start, end, now, room.blocked, room.bookings);
  return { available: reasons.length === 0, reasons };
}

if (typeof module !== "undefined") module.exports = { DAY_END, MAX_DURATION, validateRequest, canBook, checkRoom };
