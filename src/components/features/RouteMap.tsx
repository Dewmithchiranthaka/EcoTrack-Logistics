import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

interface RouteMapProps {
  routePoints: Array<{ lat: number; lng: number; label: string }>;
  routeType: string;
  distance: number;
}

export const RouteMap = ({ routePoints, routeType, distance }: RouteMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || routePoints.length === 0) return;

    // Initialize map
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const map = L.map(mapRef.current).setView(
      [routePoints[0].lat, routePoints[0].lng],
      10
    );

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Create custom icons
    const startIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background: #10b981; width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 12px;">S</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const endIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background: #ef4444; width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 12px;">E</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const waypointIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="background: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    // Add markers
    routePoints.forEach((point, index) => {
      let icon = waypointIcon;
      if (index === 0) icon = startIcon;
      if (index === routePoints.length - 1) icon = endIcon;

      L.marker([point.lat, point.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: sans-serif;">
            <strong style="font-size: 13px;">${point.label}</strong><br/>
            <span style="font-size: 11px; color: #666;">${point.lat.toFixed(4)}, ${point.lng.toFixed(4)}</span>
          </div>
        `);
    });

    // Draw route line
    const routeCoords = routePoints.map(p => [p.lat, p.lng] as [number, number]);
    const isEcoRoute = routeType.toLowerCase().includes('eco');
    
    L.polyline(routeCoords, {
      color: isEcoRoute ? '#10b981' : '#3b82f6',
      weight: 4,
      opacity: 0.8,
      dashArray: isEcoRoute ? '10, 5' : undefined,
    }).addTo(map);

    // Fit bounds
    const bounds = L.latLngBounds(routeCoords);
    map.fitBounds(bounds, { padding: [40, 40] });

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [routePoints, routeType]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full rounded-lg"
      style={{ minHeight: '250px' }}
    />
  );
};
