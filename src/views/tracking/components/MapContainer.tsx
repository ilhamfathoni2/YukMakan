"use client";

import { useEffect, useState } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon visibility issue in React/Next
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapContainer() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full bg-surface-container-low animate-pulse"></div>;

  return (
    <LeafletMap center={[-6.2088, 106.8456]} zoom={14} className="w-full h-full z-0 relative" zoomControl={false}>
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[-6.2050, 106.8410]} icon={icon}>
        <Popup className="font-body font-medium">Budi is arriving soon!</Popup>
      </Marker>
      <Marker position={[-6.2100, 106.8500]} icon={icon} opacity={0.5}>
        <Popup className="font-body font-medium">Destination</Popup>
      </Marker>
    </LeafletMap>
  );
}
