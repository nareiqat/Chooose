# Flight details app

A two-page trip browsing application built with React, TypeScript, and Radix Themes.

## Prerequisites

- Node.js 20.19+
- npm

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3000
```

## Running the project

You need two terminals — one for the mock server, one for the React app.

**Terminal 1 — Mock server:**

```bash
npx json-server db/db.json --port 3000
```

**Terminal 2 — React app:**

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Endpoints

| Method | URL             | Description              |
| ------ | --------------- | ------------------------ |
| GET    | `/trips`        | List of all trips        |
| GET    | `/trips/:id`    | Single trip by ID        |

## Features

- Card grid and table display modes
- Search, sort, and filter (rating, emissions)
- Infinite scroll in both card and table views
- Trip details page
- Server data cached between page navigations
- Fully responsive

## Project structure

```text
src/
├── App.tsx                      # Route definitions only — maps "/" and "/trips/:id" to pages
│
├── pages/
│   ├── TripList.tsx             # Main listing page — holds all filter/sort/search state,
│   │                            # the filtered + sorted trip list (useMemo), and the
│   │                            # IntersectionObserver that drives infinite scroll
│   └── TripDetails.tsx          # Single trip page — fetches one trip by ID and renders
│                                # the image, overview, advantages, and sticky summary card
│
├── components/
│   ├── ControlBar.tsx           # Top toolbar — search field, sort selector + direction
│   │                            # toggle, filters popover (rating + emissions slider),
│   │                            # and card/table view toggle
│   ├── TripCard.tsx             # Individual trip card with background image, title,
│   │                            # country/day count, emissions badge, rating bar, and
│   │                            # a "Learn more" link to the details page
│   ├── TripTable.tsx            # Responsive table view — photo, title (linked), countries,
│   │                            # days, CO₂, and star rating columns
│   └── StarRating.tsx           # Renders fractional star ratings using inline SVG with a
│                                # linearGradient fill — supports any value in [0, 5]
│
├── utils/
│   └── formatters.ts            # formatCo2 (kg → "810 kg CO₂e" / "2.4 t CO₂e") and
│                                # emissionsInTons (compact version used on cards)
│
└── types/
    └── types.ts                 # Trip and SortField TypeScript types
```
