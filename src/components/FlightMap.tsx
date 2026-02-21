'use client';

import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '@/store';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function createPlaneIcon(heading: number = 0, color: string = '#ef4444') {
  return L.divIcon({
    className: 'plane-marker',
    html: `
      <div style="transform: rotate(${heading}deg); transform-origin: center;" class="plane-container">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="${color}" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.5))">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
        </svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function FitBoundsOnSelect() {
  const { selectedCelebrity, flightPaths } = useStore();
  const map = useMap();

  useEffect(() => {
    if (selectedCelebrity) {
      const celebPaths = flightPaths.filter((p) => p.celebrityId === selectedCelebrity.id);
      if (celebPaths.length > 0) {
        const bounds = celebPaths.flatMap((p) => p.positions);
        if (bounds.length > 0) {
          map.fitBounds(bounds as [number, number][], { padding: [50, 50] });
        }
      }
    }
  }, [selectedCelebrity, flightPaths, map]);

  return null;
}

export default function FlightMap() {
  const { flights, flightPaths, selectedCelebrity, celebrities } = useStore();

  const selectedFlightPaths = useMemo(() => {
    if (!selectedCelebrity) return [];
    return flightPaths.filter((p) => p.celebrityId === selectedCelebrity.id);
  }, [flightPaths, selectedCelebrity]);

  const celebrityFlightMap = useMemo(() => {
    const map = new Map<string, string>();
    celebrities.forEach((c) => {
      c.aircraftRegistrations.forEach((reg) => {
        map.set(reg.toLowerCase(), c.id);
      });
    });
    return map;
  }, [celebrities]);

  const mappedFlights = useMemo(() => {
    return flights.map((f) => ({
      ...f,
      celebrityId: celebrityFlightMap.get(f.icao24.toLowerCase()),
    }));
  }, [flights, celebrityFlightMap]);

  const visibleFlights = selectedCelebrity
    ? mappedFlights.filter((f) => f.celebrityId === selectedCelebrity.id)
    : mappedFlights;

  return (
    <MapContainer
      center={[39.8283, -98.5795]}
      zoom={4}
      style={{ height: '100%', width: '100%' }}
      className="rounded-xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <FitBoundsOnSelect />
      
      {visibleFlights.map((flight) => (
        <Marker
          key={flight.icao24}
          position={[flight.latitude, flight.longitude]}
          icon={createPlaneIcon(flight.heading, flight.celebrityId ? '#f97316' : '#6b7280')}
        >
          <Popup>
            <div className="text-sm min-w-[150px]">
              <div className="font-bold text-base mb-2">{flight.callsign || 'N/A'}</div>
              <div className="space-y-1 text-zinc-600">
                <div className="flex justify-between">
                  <span>Altitude:</span>
                  <span className="font-medium text-zinc-900">{Math.round(flight.altitude)} m</span>
                </div>
                <div className="flex justify-between">
                  <span>Speed:</span>
                  <span className="font-medium text-zinc-900">{Math.round(flight.velocity)} m/s</span>
                </div>
                <div className="flex justify-between">
                  <span>Heading:</span>
                  <span className="font-medium text-zinc-900">{Math.round(flight.heading)}°</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className={`font-medium ${flight.onGround ? 'text-yellow-600' : 'text-green-600'}`}>
                    {flight.onGround ? 'On Ground' : 'In Flight'}
                  </span>
                </div>
              </div>
              {flight.celebrityId && (
                <div className="mt-2 pt-2 border-t border-zinc-200">
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">
                    Celebrity Aircraft
                  </span>
                </div>
              )}
            </div>
          </Popup>
        </Marker>
      ))}

      {selectedFlightPaths.map((path, idx) => (
        <Polyline
          key={idx}
          positions={path.positions}
          pathOptions={{ 
            color: '#f97316', 
            weight: 3, 
            opacity: 0.8,
            dashArray: '10, 5',
          }}
        />
      ))}
    </MapContainer>
  );
}