# Smart Campus Room Availability Checker (Assignment 04)

## Structure
- `rooms.js`   – fictional room catalog (4 rooms) and fixed NOW = 540
- `rules.js`   – booking/availability rules AC1–AC5 (`validateRequest`, `canBook`, `checkRoom`)
- `filters.js` – room filtering F1–F3 (`filterRooms`)
- `ui.js`      – UI presentation only (inputs, rendering, empty state F4, room switching F5)
- `index.html` – page layout
- `tests/rules.test.js` – 14 automated tests (AC1–AC5 regression + F1–F5)
- `../v1/index.html` – original single-file baseline

## Requirements
Node.js 18+ (no packages to install). Any modern browser.

## Run
Open `index.html` in a browser (double-click).

## Test
```
node --test
```
