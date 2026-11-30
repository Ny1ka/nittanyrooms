<p align="center">
  <a href="https://nittanyrooms.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="nittany-rooms-design/logo/readme-header-dark.png">
      <img src="nittany-rooms-design/logo/readme-header-light.png" alt="Nittany Rooms" width="420">
    </picture>
  </a>
</p>

A visual study-room finder for **Penn State University Park**. Pick a building on a 3D campus map, see which rooms are open right now and for how long, and continue to the **official Penn State reservation page** for that exact room.

**Live:** https://nittanyrooms.vercel.app

> **Inspired by [illiniSpots](https://illinispots.com)** ([github.com/plon/illinispots](https://github.com/plon/illinispots)), made by [plon](https://github.com/plon) for UIUC. Nittany Rooms brings the same idea to Penn State University Park with its own code and design.

> **Student-made. Not an official Penn State service.** Nittany Rooms does not make reservations. Penn State's own systems decide who can book and confirm every booking.

![Nittany Rooms: 3D campus map with buildings colored by availability, and the building list](nittany-rooms-design/png/03-desktop-campus-dark.png)

## What it does

### Live availability on a 3D campus map

Buildings with reservable rooms are drawn from their OpenStreetMap outlines and colored by what's free at the selected time: **green** = rooms open, **yellow** = a room opens within 30 minutes, **orange** = rooms close for the day within 30 minutes, **red** = none open, **grey** = closed or can't be checked, **purple** = walk-in study space. The list groups Libraries, Engineering, and open study spaces, with one badge per building (`22/36`, `2 soon`, `0/8`, `Closed`, `Check site`).

Library availability is live from Penn State's public LibCal, refreshed every 3 minutes.

### From building to room to booking

| Building | Room |
|---|---|
| ![Building view: rooms by floor with status and a mini timeline each](nittany-rooms-design/png/04-desktop-building-dark.png) | ![Room view: day timeline, bookable windows, and the official booking button](nittany-rooms-design/png/05-desktop-room-dark.png) |

Choosing a building shows its **building hours** in small text, for example "Open until 5:00 PM" or "Closing soon · 5:00 PM". Hours for library buildings come from LibCal; other buildings show "Hours unavailable" until sourced hours are added to `data/building-hours.json`. It also flies the camera in and lists its rooms by floor, each with a status chip and a mini day timeline. A room shows its features and capacity, a timeline for the day, the windows you can actually book (gaps too short to book are hidden), and **Continue to Penn State reservation**. That button goes straight to the room's LibCal page, **already open on your chosen date**, and tells you which time to tap. LibCal has no link parameter for the time itself. For College of Engineering rooms, it opens Outlook with step-by-step instructions.

### Closest room and a walking route

![Near me: closest building card and an animated walking route on the map](nittany-rooms-design/png/11-desktop-near-me-route.png)

**Near me** sorts buildings by walking distance and shows the closest one, plus the closest with a room open now. **Show walking route** draws an animated path from your location. It asks before sending your location to the OpenStreetMap routing service (FOSSGIS OSRM).

### Favorites, calendar, sharing, and reporting

- **Favorites:** star buildings and rooms to pin them at the top of the list with live status. Saved in your browser only, with no account.
- **Pick your exact time:** drag the booking block inside an open window, or use the Start and Length sliders (15 minutes up to the 3-hour maximum).
- **Notify me when it opens:** watch a busy room and choose the length you need (15 min to 2 hr). When a slot frees up within 30 minutes of your time, you get a push notification, **even with the site closed**, plus an in-app alert. Tapping it opens the room. Alerts fire once and expire after their day. On iPhone, add the site to your Home Screen first. Without push support, it still works while the site is open in a tab.
- **Add to calendar:** after Penn State confirms your booking, add it to Apple or Outlook (.ics) or Google Calendar.
- **Share room:** send a link that reopens the exact room, date, and time, using your phone's share sheet or copied to the clipboard.
- **Report wrong info:** opens a GitHub issue pre-filled with the room's ID, sources, and a checklist, so data fixes are quick.

### Filters, time travel, and settings

| Filters | Date and time | Settings |
|---|---|---|
| ![Filters: open now, accessible, free until, available for at least, group size, sort by distance](nittany-rooms-design/png/09-desktop-filters.png) | ![Date and time picker: next 15 days and half-hour times](nittany-rooms-design/png/10-desktop-date-time.png) | ![Settings: appearance, important notes, data updates, GitHub](nittany-rooms-design/png/12-desktop-settings.png) |

- **Filters:** Open now, Accessible, **Free until**, **Available for at least**, group size, sort by distance.
- **Date and time:** check any time in Penn State's two-week booking window.
- **Settings (⋯):** Appearance (Light / Dark / Auto), **Show map** (turn it off for a list-only view that doesn't load the map), Important notes on how data is sourced, Data updates, Report wrong info. The GitHub icon next to it opens the source code.

### Open study spaces

![Open study spaces: library study areas with live hours, plus HUB and Penn State Learning](nittany-rooms-design/png/13-desktop-open-study-spaces.png)

Walk-in spaces that don't need a reservation. Library study areas show live open or closed status. Spaces without published weekly hours, like the HUB lounges and Penn State Learning, say **Check hours** and link to the official page.

### Light mode and phones

| Light | Phone | Phone room |
|---|---|---|
| ![Light theme](nittany-rooms-design/png/06-desktop-campus-light.png) | ![Phone: map with bottom sheet](nittany-rooms-design/png/07-mobile-campus-dark.png) | ![Phone: room details](nittany-rooms-design/png/08-mobile-room-dark.png) |

> Screenshots use **sample availability** (Mon Nov 23, 1:00 PM) so every state is visible; the live site shows real data.

## Coverage

| Where | Rooms | Booking | Availability |
|---|---|---|---|
| Pattee and Paterno, EMS (Deike), PMS (Davey), Architecture (Stuckeman) libraries | 53 | LibCal, direct room links | Live |
| Engineering Library (ECoRE) | 5 | Outlook (College of Engineering) | Check on PSU site |
| Leonhard Knowledge Commons | 6 (105A–F) | Outlook (College of Engineering) | Check on PSU site |
| Open study spaces | 6 | Walk-in | Library hours live; others "Check hours" |

Campus-wide classroom availability (classes, events, and building hours, like illiniSpots) is waiting on Penn State's permission. See [docs/research/SOURCE_INVENTORY.md](docs/research/SOURCE_INVENTORY.md) §9.

## Repository layout

| Path | Purpose |
|---|---|
| `apps/web/` | React + TypeScript + Vite app: 3D map (MapLibre + OpenFreeMap), sidebar, room timeline, booking handoff |
| `apps/web/api/` | Vercel Functions: `GET /api/availability?date=` (live LibCal availability, CDN-cached), `POST/DELETE /api/watches` and `GET /api/check-watches` (push alerts), `GET /api/push-config` |
| `apps/web/public/sw.js` | Service worker that shows push notifications |
| `apps/web/e2e/` | Playwright end-to-end tests (mocked API, keyboard, mobile, axe accessibility) |
| `packages/core/` | Shared schemas, the availability engine (pure functions), data-quality checks, LibCal ingestion |
| `data/` | Buildings, rooms, providers, policies, open spaces, and footprints, each with sources and verification dates |
| `docs/` | Plan, architecture, research, source inventory, known limitations |
| `nittany-rooms-design/` | Design system v2.1: tokens, design sheet, screenshots, logo, Inter font |

## Getting started

Requires Node 22+ and pnpm 10.

```sh
pnpm install
pnpm validate:data   # data-quality gate
pnpm test            # unit tests
pnpm e2e             # build + Playwright end-to-end tests
pnpm dev             # web app (also serves /api locally)
```

Server env vars (Vercel; see `apps/web/.env.example`):

- `LIBCAL_LIVE=off` disables live library availability; `LIBCAL_USER_AGENT` sets the identifier sent to LibCal.
- **Push alerts (optional):** connect **Upstash for Redis** in Vercel Storage (sets `KV_REST_API_URL` / `KV_REST_API_TOKEN`). Run `node apps/web/scripts/gen-push-keys.mjs` to generate `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` and `CRON_SECRET` into a git-ignored file, then add them to Vercel. Add `CRON_SECRET` as a GitHub Actions secret and redeploy. A GitHub Actions schedule (`.github/workflows/watch-check.yml`) checks alerts every ~5 minutes.

CI (GitHub Actions) runs the data gate, typecheck, unit tests, build, and end-to-end tests on every push. A separate scheduled workflow runs the alert checker. Vercel deploys `main` automatically (Root Directory: `apps/web`).

## Data rules

- Never invent buildings, rooms, coordinates, floor layouts, booking URLs, hours, or availability.
- Every record carries its source, its verification date, and a confidence status.
- If availability can't be verified, it's shown as **"Check PSU site"** (or "Check hours"), never as free.
- Penn State's booking page always has the final say.
- Privacy: favorites, alerts and your location stay in your browser. Push alerts store only an anonymous push subscription with the room and time, deleted once the alert fires or the day ends.

## Credits

Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (ODbL), tiles by [OpenFreeMap](https://openfreemap.org), and walking routes by [FOSSGIS OSRM](https://routing.openstreetmap.de/about.html). Inspired by [illiniSpots](https://github.com/plon/illinispots) by [plon](https://github.com/plon): the map-plus-schedule idea, live library availability, and the clean list layout. No code was copied.

## License

MIT. See [LICENSE](LICENSE).
