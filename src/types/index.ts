export interface Celebrity {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  aircraftRegistrations: string[];
  totalFlights: number;
  totalDistanceKm: number;
  totalCarbonKg: number;
  alertsEnabled: boolean;
}

export interface Flight {
  icao24: string;
  callsign: string;
  originCountry: string;
  longitude: number;
  latitude: number;
  altitude: number;
  velocity: number;
  heading: number;
  verticalRate: number;
  lastContact: number;
  onGround: boolean;
  departureAirport?: string;
  arrivalAirport?: string;
  estimatedArrival?: string;
  celebrityId?: string;
}

export interface FlightPath {
  celebrityId: string;
  positions: [number, number][];
  departure: string;
  arrival: string;
  distanceKm: number;
  carbonKg: number;
  timestamp: number;
}

export interface Alert {
  id: string;
  celebrityId: string;
  celebrityName: string;
  type: 'departure' | 'arrival' | 'high_emission';
  message: string;
  timestamp: number;
  read: boolean;
}

export interface CarbonStats {
  totalCarbonKg: number;
  totalFlights: number;
  totalDistanceKm: number;
  averagePerFlight: number;
  topEmitter: Celebrity | null;
  comparisonToAverage: number;
}

export const CARBON_PER_KM_PRIVATE_JET = 2.5; // kg CO2 per km for private jets
export const AVERAGE_PERSON_ANNUAL_CARBON = 4000; // kg CO2 per year