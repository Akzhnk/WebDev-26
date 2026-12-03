// UI presentation only (loaded after rooms.js, rules.js, filters.js): reads inputs, calls filters/rules, renders results.

const $ = (id) => document.getElementById(id);

ALL_EQUIPMENT.forEach((item) => {
  $("equipment").insertAdjacentHTML("beforeend",
    `<label class="chk"><input type="checkbox" value="${item}"> ${item}</label>`);
});

function render(box, ok, text) {
  box.className = ok ? "ok" : "bad";
  box.textContent = text;
}

function update() {
  const attendees = Number($("attendees").value) || 1;
  const equipment = [...document.querySelectorAll("#equipment input:checked")].map((c) => c.value);
  const matches = filterRooms(ROOMS, attendees, equipment);
  const select = $("room");
  const previous = select.value;

  select.innerHTML = matches.map((r) =>
    `<option value="${r.id}">${r.name} (cap ${r.capacity}; ${r.equipment.join(", ")})</option>`).join("");
  if (matches.some((r) => r.id === previous)) select.value = previous;

  $("empty").hidden = matches.length > 0;          // F4
  select.disabled = $("check").disabled = matches.length === 0;
  $("result").className = "";
  $("result").textContent = "";
  showBookings();
}

function showBookings() {
  const room = ROOMS.find((r) => r.id === $("room").value);
  $("bookings").textContent = room
    ? "Existing bookings: " + (room.bookings.map(([s, e]) => `${s}–${e}`).join(", ") || "none")
    : "";
}

function check() {
  const room = ROOMS.find((r) => r.id === $("room").value);
  if (!room) return;
  const start = Number($("start").value);
  const end = Number($("end").value);
  const { available, reasons } = checkRoom(room, start, end, NOW);
  render($("result"), available,
    available ? `Available – ${room.name}` : `Unavailable – ${reasons.join(" ")}`);
}

$("attendees").addEventListener("input", update);
$("equipment").addEventListener("change", update);
$("room").addEventListener("change", () => { showBookings(); if ($("start").value) check(); }); // F5
$("check").addEventListener("click", check);
$("now").textContent = NOW;
update();
