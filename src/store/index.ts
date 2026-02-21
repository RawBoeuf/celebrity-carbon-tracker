import { create } from 'zustand';
import { Celebrity, Flight, Alert, FlightPath } from '@/types';
import { CELEBRITIES } from '@/data/celebrities';

interface AppState {
  celebrities: Celebrity[];
  flights: Flight[];
  flightPaths: FlightPath[];
  alerts: Alert[];
  selectedCelebrity: Celebrity | null;
  isLoading: boolean;
  error: string | null;

  setSelectedCelebrity: (celebrity: Celebrity | null) => void;
  setFlights: (flights: Flight[]) => void;
  addFlightPath: (path: FlightPath) => void;
  addAlert: (alert: Alert) => void;
  markAlertRead: (alertId: string) => void;
  toggleCelebrityAlerts: (celebrityId: string) => void;
  updateCelebrityStats: (celebrityId: string, stats: { flights: number; distance: number; carbon: number }) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useStore = create<AppState>((set) => ({
  celebrities: CELEBRITIES,
  flights: [],
  flightPaths: [],
  alerts: [],
  selectedCelebrity: null,
  isLoading: false,
  error: null,

  setSelectedCelebrity: (celebrity) => set({ selectedCelebrity: celebrity }),

  setFlights: (flights) => set({ flights }),

  addFlightPath: (path) => set((state) => ({ flightPaths: [...state.flightPaths, path] })),

  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts].slice(0, 50) })),

  markAlertRead: (alertId) => set((state) => ({
    alerts: state.alerts.map((a) => (a.id === alertId ? { ...a, read: true } : a)),
  })),

  toggleCelebrityAlerts: (celebrityId) => set((state) => ({
    celebrities: state.celebrities.map((c) =>
      c.id === celebrityId ? { ...c, alertsEnabled: !c.alertsEnabled } : c
    ),
  })),

  updateCelebrityStats: (celebrityId, stats) => set((state) => ({
    celebrities: state.celebrities.map((c) =>
      c.id === celebrityId
        ? {
            ...c,
            totalFlights: c.totalFlights + stats.flights,
            totalDistanceKm: c.totalDistanceKm + stats.distance,
            totalCarbonKg: c.totalCarbonKg + stats.carbon,
          }
        : c
    ),
  })),

  setLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),
}));