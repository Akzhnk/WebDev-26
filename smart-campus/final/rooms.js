// Room data only (fictional). Each room owns its bookings.
const NOW = 540; // fixed current time: 09:00

const ROOMS = Object.freeze([
  { id: "A101", name: "Seminar Room A101", capacity: 10, equipment: ["projector", "whiteboard"], blocked: false, bookings: [[600, 660]] },
  { id: "B202", name: "Lab B202", capacity: 25, equipment: ["projector", "computers", "whiteboard"], blocked: false, bookings: [[660, 780]] },
  { id: "C303", name: "Study Room C303", capacity: 4, equipment: ["whiteboard"], blocked: false, bookings: [] },
  { id: "D404", name: "Lecture Hall D404", capacity: 60, equipment: ["projector", "microphone"], blocked: true, bookings: [] },
]);

const ALL_EQUIPMENT = ["projector", "whiteboard", "computers", "microphone"];

if (typeof module !== "undefined") module.exports = { NOW, ROOMS, ALL_EQUIPMENT };
