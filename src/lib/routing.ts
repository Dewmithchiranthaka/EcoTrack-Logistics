import { vehicles, type Vehicle } from './data';

export interface RouteResult {
  type: string;
  distance: number;
  time: number;
  co2Emissions: number;
  fuelCostLKR: number;
  path: string[];
  coordinates: Array<{ lat: number; lng: number; label: string }>;
}

export const calculateDistance = (from: string, to: string): number => {
  // Simulate distance calculation based on common Sri Lankan routes
  // Colombo to Kandy ~115km, Colombo to Galle ~120km
  return parseFloat((Math.random() * 40 + 100).toFixed(1));
};

export const calculateEmissions = (distance: number, vehicleType: string): number => {
  const vehicle = vehicles.find(v => v.type === vehicleType);
  const emissionFactor = vehicle?.emission || 0.3;
  return parseFloat((distance * emissionFactor).toFixed(2));
};

export const calculateRouteOptions = (
  pickup: string,
  delivery: string,
  vehicleType: string
): { routes: RouteResult[]; apiFailure: boolean } => {
  // 20% chance of API failure simulation
  const apiFailure = Math.random() < 0.2;
  
  const baseDistance = calculateDistance(pickup, delivery);
  const baseTime = Math.round(baseDistance / 50 * 60); // ~50 km/h average
  const vehicle = vehicles.find(v => v.type === vehicleType) || vehicles[0];
  
  // Sri Lanka route coordinates (example: Colombo to Kandy)
  const colomboLat = 6.9271;
  const colomboLng = 79.8612;
  const kandyLat = 7.2906;
  const kandyLng = 80.6337;

  // Simulate different routes (fuel cost in LKR - ~45 LKR per km for typical vehicles)
  const fastRoute: RouteResult = {
    type: 'Fastest Route',
    distance: baseDistance,
    time: baseTime,
    co2Emissions: parseFloat((baseDistance * vehicle.emission).toFixed(2)),
    fuelCostLKR: parseFloat((baseDistance * 45).toFixed(2)),
    path: ['Start', 'Via A', 'Via B', 'End'],
    coordinates: [
      { lat: colomboLat, lng: colomboLng, label: pickup },
      { lat: 7.0, lng: 79.95, label: 'Via Kaduwela' },
      { lat: 7.15, lng: 80.3, label: 'Via Kegalle' },
      { lat: kandyLat, lng: kandyLng, label: delivery }
    ]
  };

  const ecoRoute: RouteResult = {
    type: 'Eco-Friendly Route',
    distance: baseDistance + 12,
    time: baseTime + 15,
    co2Emissions: parseFloat(((baseDistance + 12) * vehicle.emission * 0.75).toFixed(2)),
    fuelCostLKR: parseFloat(((baseDistance + 12) * 36).toFixed(2)),
    path: ['Start', 'Eco Via 1', 'Eco Via 2', 'Eco Via 3', 'End'],
    coordinates: [
      { lat: colomboLat, lng: colomboLng, label: pickup },
      { lat: 6.98, lng: 79.92, label: 'Via Malabe' },
      { lat: 7.05, lng: 80.1, label: 'Via Avissawella' },
      { lat: 7.2, lng: 80.4, label: 'Via Gampola' },
      { lat: kandyLat, lng: kandyLng, label: delivery }
    ]
  };
  
  return { routes: [fastRoute, ecoRoute], apiFailure };
};
