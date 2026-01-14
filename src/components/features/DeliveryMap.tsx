import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { Parcel } from '@/lib/data';

// Fix for default markers in Leaflet with Webpack/Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface Props {
  parcel: Parcel;
}

export const DeliveryMap = ({ parcel }: Props) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const currentMarkerRef = useRef<L.Marker | null>(null);
  const destinationMarkerRef = useRef<L.Marker | null>(null);
  const routeLineRef = useRef<L.Polyline | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map only once
    if (!mapInstanceRef.current) {
      const map = L.map(mapRef.current).setView([parcel.lat, parcel.lng], 10);

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Remove existing markers and route
    if (currentMarkerRef.current) {
      map.removeLayer(currentMarkerRef.current);
    }
    if (destinationMarkerRef.current) {
      map.removeLayer(destinationMarkerRef.current);
    }
    if (routeLineRef.current) {
      map.removeLayer(routeLineRef.current);
    }

    // Create custom icons
    const currentLocationIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background: #10b981; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3" fill="#10b981"/>
        </svg>
      </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    const destinationIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background: #ef4444; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3" fill="#ef4444"/>
        </svg>
      </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
    });

    // Add current location marker
    currentMarkerRef.current = L.marker([parcel.lat, parcel.lng], { icon: currentLocationIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: sans-serif;">
          <strong style="font-size: 14px; color: #10b981;">📍 Current Location</strong><br/>
          <span style="font-size: 12px; color: #666;">${parcel.location}</span><br/>
          <span style="font-size: 11px; color: #999;">Status: ${parcel.status}</span>
        </div>
      `);

    // Add destination marker
    destinationMarkerRef.current = L.marker([parcel.destinationLat, parcel.destinationLng], { icon: destinationIcon })
      .addTo(map)
      .bindPopup(`
        <div style="font-family: sans-serif;">
          <strong style="font-size: 14px; color: #ef4444;">🎯 Destination</strong><br/>
          <span style="font-size: 12px; color: #666;">${parcel.destination}</span><br/>
          <span style="font-size: 11px; color: #999;">ETA: ${parcel.eta}</span>
        </div>
      `);

    // Draw route line
    routeLineRef.current = L.polyline(
      [[parcel.lat, parcel.lng], [parcel.destinationLat, parcel.destinationLng]],
      {
        color: '#3b82f6',
        weight: 3,
        opacity: 0.7,
        dashArray: '10, 10',
      }
    ).addTo(map);

    // Fit bounds to show both markers
    const bounds = L.latLngBounds(
      [parcel.lat, parcel.lng],
      [parcel.destinationLat, parcel.destinationLng]
    );
    map.fitBounds(bounds, { padding: [50, 50] });

    // Cleanup
    return () => {
      // Don't destroy map instance, just remove layers
    };
  }, [parcel]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full rounded-lg"
      style={{ minHeight: '400px' }}
    />
  );
};
