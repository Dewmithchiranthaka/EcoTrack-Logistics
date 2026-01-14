import { parcels, type Parcel } from './data';

export const getParcelById = (id: string): Parcel | undefined => {
  const storedParcels = getStoredParcels();
  return storedParcels.find(p => p.id.toLowerCase() === id.toLowerCase());
};

export const updateParcelLocation = (parcelId: string): Parcel | undefined => {
  const storedParcels = getStoredParcels();
  const parcelIndex = storedParcels.findIndex(p => p.id === parcelId);
  
  if (parcelIndex === -1) return undefined;
  
  const parcel = storedParcels[parcelIndex];
  
  // Simulate GPS coordinate change (small random movement)
  const latChange = (Math.random() - 0.5) * 0.01; // ~1km movement
  const lngChange = (Math.random() - 0.5) * 0.01;
  
  parcel.lat = parseFloat((parcel.lat + latChange).toFixed(6));
  parcel.lng = parseFloat((parcel.lng + lngChange).toFixed(6));
  parcel.location = `${parcel.lat.toFixed(3)}, ${parcel.lng.toFixed(3)}`;
  
  // Update status progression based on time
  const statusProgression: Parcel['status'][] = [
    'Picked Up',
    'In Transit',
    'Out for Delivery',
    'Delivered'
  ];
  
  const currentIndex = statusProgression.indexOf(parcel.status);
  if (currentIndex < statusProgression.length - 1 && Math.random() > 0.6) {
    parcel.status = statusProgression[currentIndex + 1];
  }
  
  storedParcels[parcelIndex] = parcel;
  localStorage.setItem('ecotrack-parcels', JSON.stringify(storedParcels));
  
  return parcel;
};

export const checkDelayAlert = (parcel: Parcel): boolean => {
  // Simulate delay check - return true if "delivery time" is >30 mins from ETA
  const now = new Date();
  const etaParts = parcel.eta.split(':');
  const etaHour = parseInt(etaParts[0]);
  const etaMinute = parseInt(etaParts[1].split(' ')[0]);
  const isPM = parcel.eta.includes('PM');
  
  const etaDate = new Date(now);
  etaDate.setHours(isPM && etaHour !== 12 ? etaHour + 12 : etaHour);
  etaDate.setMinutes(etaMinute);
  
  const diffMinutes = (etaDate.getTime() - now.getTime()) / 1000 / 60;
  
  // Simulate delay if parcel is in transit and random chance
  return (parcel.status === 'In Transit' || parcel.status === 'Out for Delivery') && 
         Math.random() > 0.7;
};

export const getStoredParcels = (): Parcel[] => {
  const stored = localStorage.getItem('ecotrack-parcels');
  if (!stored) {
    localStorage.setItem('ecotrack-parcels', JSON.stringify(parcels));
    return parcels;
  }
  return JSON.parse(stored);
};

export const initializeParcels = () => {
  if (!localStorage.getItem('ecotrack-parcels')) {
    localStorage.setItem('ecotrack-parcels', JSON.stringify(parcels));
  }
};
