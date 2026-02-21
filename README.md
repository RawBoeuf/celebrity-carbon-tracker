# ✈️ Celebrity Carbon Tracker

Real-time private jet flight tracking and carbon emissions monitoring for public figures.

[![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-5-purple?style=flat-square)](https://github.com/pmndrs/zustand)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green?style=flat-square)](https://leafletjs.com/)

## Features

- **Live Flight Map** - Real-time aircraft positions on interactive map (OpenSky Network)
- **Carbon Leaderboard** - Ranked emissions by celebrity with impact comparisons
- **Flight Alerts** - Real-time notifications when tracked aircraft are active
- **Carbon Statistics** - Environmental impact data and comparisons to average individuals

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Framework** | Next.js 16 (App Router) | Full-stack React framework |
| **UI** | React 19 + TypeScript | Type-safe component architecture |
| **Styling** | Tailwind CSS 4 | Utility-first CSS |
| **State** | Zustand 5 | Lightweight global state management |
| **Maps** | React Leaflet + OpenStreetMap | Interactive mapping |
| **Data** | OpenSky Network API | Real-time flight tracking |

## Quick Start

```bash
npm install    # Install dependencies
npm run dev    # Start dev server on localhost:3000
npm run build  # Production build
npm run lint   # Run ESLint
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/flights` | GET | Proxy to OpenSky Network API, returns live flight data |

Query parameters: `callsign`, `origin`, `destination` (optional filters)

## Project Structure

```
src/
├── app/
│   ├── api/flights/route.ts  # OpenSky proxy API
│   ├── page.tsx              # Main dashboard
│   └── layout.tsx            # Root layout
├── components/
│   ├── FlightMap.tsx         # Leaflet map with live positions
│   ├── Leaderboard.tsx       # Carbon emissions rankings
│   ├── CarbonStats.tsx       # Environmental impact stats
│   └── AlertsPanel.tsx       # Flight notifications
├── data/
│   └── celebrities.ts        # Celebrity & aircraft registry
├── store/
│   └── index.ts              # Zustand state management
├── types/
│   └── index.ts              # TypeScript type definitions
└── utils/
    └── time.ts               # Time formatting utilities
```

## Data Sources

- **Flight Data**: [OpenSky Network](https://opensky-network.org/) - Free ADS-B flight tracking data
- **Aircraft Registry**: Publicly available tail numbers from FAA/ICAO databases

## Methodology

- **Emissions**: Estimated at **2.5 kg CO₂ per kilometer** for private jets
- **Comparison**: Average person produces ~4,000 kg CO₂/year globally
- **Tracking**: Real-time ADS-B signals from aircraft transponders

---

Flight data provided by OpenSky Network. For educational and informational purposes only.