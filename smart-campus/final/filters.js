// Filtering logic (F1-F3). No UI code here.
function filterRooms(rooms, attendees, requiredEquipment = []) {
  return rooms.filter(
    (r) =>
      !r.blocked &&                                            // F3
      r.capacity >= attendees &&                               // F1
      requiredEquipment.every((item) => r.equipment.includes(item)) // F2
  );
}

if (typeof module !== "undefined") module.exports = { filterRooms };
