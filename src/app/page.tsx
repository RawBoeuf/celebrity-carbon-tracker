'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Leaderboard from '@/components/Leaderboard';
import CarbonStats from '@/components/CarbonStats';
import AlertsPanel from '@/components/AlertsPanel';
import { useStore } from '@/store';
import { FlightPath, Alert, CARBON_PER_KM_PRIVATE_JET } from '@/types';

const FlightMap = dynamic(() => import('@/components/FlightMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-zinc-800/50 rounded-2xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-zinc-700 animate-pulse flex items-center justify-center">
          <svg className="w-6 h-6 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
        </div>
        <div className="text-zinc-500 text-sm">Loading map...</div>
      </div>
    </div>
  ),
});

function generateMockFlightData(celebrityIds: string[]) {
  const paths: FlightPath[] = [];
  const alerts: Alert[] = [];
  const airports = [
    { code: 'LAX', lat: 33.9425, lon: -118.4081 },
    { code: 'JFK', lat: 40.6413, lon: -73.7781 },
    { code: 'TEB', lat: 40.8501, lon: -74.0609 },
    { code: 'VNY', lat: 34.2097, lon: -118.4894 },
    { code: 'MIA', lat: 25.7959, lon: -80.2870 },
    { code: 'LHR', lat: 51.47, lon: -0.4543 },
    { code: 'DXB', lat: 25.2532, lon: 55.3657 },
    { code: 'BNA', lat: 36.1263, lon: -86.6774 },
    { code: 'LAS', lat: 36.084, lon: -115.1537 },
  ];

  celebrityIds.forEach((id) => {
    const numPaths = Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i < numPaths; i++) {
      const from = airports[Math.floor(Math.random() * airports.length)];
      let to = airports[Math.floor(Math.random() * airports.length)];
      while (to.code === from.code) {
        to = airports[Math.floor(Math.random() * airports.length)];
      }

      const distance = Math.round(
        Math.sqrt(Math.pow(to.lat - from.lat, 2) + Math.pow(to.lon - from.lon, 2)) * 111
      );
      const midLat = (from.lat + to.lat) / 2;
      const midLon = (from.lon + to.lon) / 2;

      paths.push({
        celebrityId: id,
        positions: [
          [from.lat, from.lon],
          [midLat + (Math.random() - 0.5) * 5, midLon + (Math.random() - 0.5) * 5],
          [to.lat, to.lon],
        ],
        departure: from.code,
        arrival: to.code,
        distanceKm: distance,
        carbonKg: Math.round(distance * CARBON_PER_KM_PRIVATE_JET),
        timestamp: Date.now() - Math.random() * 86400000,
      });
    }

    if (Math.random() > 0.4) {
      const alertTypes = ['departure', 'arrival', 'high_emission'] as const;
      const fromAirport = airports[Math.floor(Math.random() * airports.length)];
      let toAirport = airports[Math.floor(Math.random() * airports.length)];
      while (toAirport.code === fromAirport.code) {
        toAirport = airports[Math.floor(Math.random() * airports.length)];
      }
      alerts.push({
        id: `alert-${id}-${Date.now()}`,
        celebrityId: id,
        celebrityName: useStore.getState().celebrities.find((c) => c.id === id)?.name || 'Unknown',
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        message: `Flight from ${fromAirport.code} to ${toAirport.code}`,
        timestamp: Date.now() - Math.random() * 3600000,
        read: false,
      });
    }
  });

  return { paths, alerts };
}

export default function Home() {
  const { setFlights, addFlightPath, addAlert, setLoading, celebrities, isLoading } = useStore();
  const [isClient, setIsClient] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const icao24s = celebrities.flatMap((c) => c.aircraftRegistrations).slice(0, 10).join(',');
        
        const response = await fetch(`/api/flights?icao24=${icao24s}`);
        const data = await response.json();
        
        if (data.flights) {
          setFlights(data.flights);
        }

        const { paths, alerts } = generateMockFlightData(celebrities.map((c) => c.id));
        paths.forEach(addFlightPath);
        alerts.forEach(addAlert);
        setLastUpdate(new Date());
      } catch (error) {
        console.error('Failed to fetch flight data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [isClient, celebrities, setFlights, addFlightPath, addAlert, setLoading]);

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-zinc-950 -z-10" />
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMyMDIwMjAiIGQ9Ik0wIDBoNjB2NjBIMHoiIG9wYWNpdHk9Ii4wNSIvPjxwYXRoIGQ9Ik0zMCAwaDMwdjYwSDMweiIgZmlsbD0iIzIwMjAyMCIgb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-40 -z-10" />
      
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 via-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-red-500/20">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-950 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                  Celebrity Carbon Tracker
                </h1>
                <p className="text-xs text-zinc-500">Real-time private jet emissions monitoring</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 text-sm text-zinc-500">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span>Live</span>
                </div>
                <span className="text-zinc-700">|</span>
                <span>OpenSky Network</span>
                {lastUpdate && (
                  <>
                    <span className="text-zinc-700">|</span>
                    <span className="tabular-nums">Updated {lastUpdate.toLocaleTimeString()}</span>
                  </>
                )}
              </div>
              
              <a
                href="https://opensky-network.org"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors"
              >
                <svg className="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-3 space-y-6">
            <Leaderboard />
            <AlertsPanel />
          </div>

          <div className="xl:col-span-6">
            <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800/50 h-[680px]">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Live Flight Map</h2>
                    <p className="text-xs text-zinc-500">Real-time aircraft positions</p>
                  </div>
                </div>
                {isLoading && (
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Syncing...</span>
                  </div>
                )}
              </div>
              <div className="h-[calc(100%-60px)] rounded-xl overflow-hidden">
                {isClient && <FlightMap />}
              </div>
            </div>
          </div>

          <div className="xl:col-span-3">
            <CarbonStats />
          </div>
        </div>
      </div>
      
      <footer className="border-t border-zinc-800/50 py-4 mt-8">
        <div className="max-w-[1600px] mx-auto px-6 text-center text-xs text-zinc-600">
          Flight data provided by OpenSky Network. Carbon emissions are estimated based on 2.5 kg CO₂/km.
        </div>
      </footer>
    </main>
  );
}