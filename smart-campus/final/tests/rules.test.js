const { test } = require("node:test");
const assert = require("node:assert/strict");
const { canBook, checkRoom } = require("../rules.js");
const { filterRooms } = require("../filters.js");
const { ROOMS } = require("../rooms.js");

const NOW = 540;
const EXISTING = [[600, 660]];

// ---- AC1-AC5 regression ----
test("AC4: touching interval 660-720 is available", () => {
  assert.equal(canBook(660, 720, NOW, false, EXISTING), true);
});
test("AC4: overlapping interval 630-690 is unavailable", () => {
  assert.equal(canBook(630, 690, NOW, false, EXISTING), false);
});
test("AC3: blocked room rejects a valid time", () => {
  assert.equal(canBook(660, 720, NOW, true, EXISTING), false);
});
test("AC2: exactly 120 minutes (720-840) is available", () => {
  assert.equal(canBook(720, 840, NOW, false, EXISTING), true);
});
test("AC2: 121 minutes (720-841) is unavailable", () => {
  assert.equal(canBook(720, 841, NOW, false, EXISTING), false);
});
test("AC1: start equal to now (540-570) is unavailable", () => {
  assert.equal(canBook(540, 570, NOW, false, EXISTING), false);
});
test("AC1: reversed times and day bounds are rejected", () => {
  assert.equal(canBook(720, 700, NOW, false, EXISTING), false);
  assert.equal(canBook(1400, 1441, NOW, false, EXISTING), false);
  assert.equal(canBook(1380, 1440, NOW, false, EXISTING), true);
});
test("AC5: checking does not mutate existing bookings", () => {
  const before = JSON.stringify(EXISTING);
  canBook(630, 690, NOW, false, EXISTING);
  canBook(660, 720, NOW, false, EXISTING);
  assert.equal(JSON.stringify(EXISTING), before);
});

// ---- F1-F5 new feature ----
const rooms = [
  { id: "R1", capacity: 10, equipment: ["projector", "whiteboard"], blocked: false, bookings: [] },
  { id: "R2", capacity: 4, equipment: ["whiteboard"], blocked: false, bookings: [] },
  { id: "R3", capacity: 60, equipment: ["projector"], blocked: true, bookings: [] },
];
const ids = (list) => list.map((r) => r.id);

test("F1: exact capacity is included, insufficient capacity excluded", () => {
  assert.deepEqual(ids(filterRooms(rooms, 10)), ["R1"]);
  assert.deepEqual(ids(filterRooms(rooms, 11)), []);
});
test("F2: room must contain ALL selected equipment", () => {
  assert.deepEqual(ids(filterRooms(rooms, 1, ["projector", "whiteboard"])), ["R1"]);
  assert.deepEqual(ids(filterRooms(rooms, 1, ["whiteboard"])), ["R1", "R2"]);
});
test("F3: blocked room is never listed and never available", () => {
  assert.ok(!ids(filterRooms(rooms, 50)).includes("R3"));
  assert.equal(checkRoom(rooms[2], 660, 720, NOW).available, false);
});
test("F4: impossible requirements return an empty list", () => {
  assert.deepEqual(filterRooms(rooms, 100, ["microphone"]), []);
});
test("F5 integration: same slot uses each chosen room's own bookings", () => {
  const a101 = ROOMS.find((r) => r.id === "A101"); // booked 600-660
  const b202 = ROOMS.find((r) => r.id === "B202"); // booked 660-780
  assert.equal(checkRoom(a101, 700, 760, NOW).available, true);
  assert.equal(checkRoom(b202, 700, 760, NOW).available, false);
});
test("Catalog has at least four rooms with required fields", () => {
  assert.ok(ROOMS.length >= 4);
  for (const r of ROOMS) {
    for (const k of ["id", "name", "capacity", "equipment", "blocked", "bookings"]) assert.ok(k in r);
  }
});
