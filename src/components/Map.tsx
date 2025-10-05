'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Location } from '@/types';
import { getCurrentBusyStatus, getBusyStatusColor } from '@/utils/busyStatus';
import { useEffect, useState } from 'react';

// Custom component for the valley label
function ValleyLabel({ position, zoomThreshold = 16 }: { position: [number, number], zoomThreshold?: number }) {
  const map = useMap();
  const [isVisible, setIsVisible] = useState(false);

  useMapEvents({
    zoomend: () => {
      setIsVisible(map.getZoom() >= zoomThreshold);
    },
    load: () => {
      setIsVisible(map.getZoom() >= zoomThreshold);
    }
  });

  if (!isVisible) return null;

  return (
    <div
      className="valley-label"
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <div 
        style={{
          backgroundColor: 'rgba(16, 185, 129, 0.2)',
          color: '#065f46',
          padding: '8px 16px',
          borderRadius: '20px',
          border: '2px solid #10b981',
          fontWeight: 'bold',
          fontSize: '16px',
          whiteSpace: 'nowrap',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }}
      >
        🌿 UTSC Valley
      </div>
    </div>
  );
}

interface MapProps {
  locations: Location[];
  onLocationClick: (location: Location) => void;
  center?: [number, number];
  zoom?: number;
}

// Component to update map view when locations change
function MapUpdater({ locations }: { locations: Location[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(
        locations.map(loc => [loc.lat, loc.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [locations, map]);
  
  return null;
}

// Custom marker icon creator
function createCustomIcon(location: Location): L.DivIcon {
  const currentStatus = getCurrentBusyStatus(location);
  const color = getBusyStatusColor(currentStatus?.status || 'moderate');
  
  return L.divIcon({
    html: `
      <div style="position: relative; width: 40px; height: 40px;" data-location-name="${location.name}">
        <div style="
          position: absolute;
          top: 0;
          left: 0;
          width: 40px;
          height: 40px;
          background-color: ${color};
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        ">
          ${location.emoji}
        </div>
        <div style="
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 8px solid ${color};
          filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.2));
        "></div>
      </div>
    `,
    className: 'custom-marker',
    iconSize: [40, 48],
    iconAnchor: [20, 48],
    popupAnchor: [0, -48],
  });
}

export default function Map({ 
  locations, 
  onLocationClick,
  center = [43.7843, -79.1874], // UTSC coordinates
  zoom = 15 
}: MapProps) {
  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-lg border-2 border-gray-200 relative">
      
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        scrollWheelZoom={true}
        aria-label="Interactive map showing nearby locations"
      >
        {/* Standard OpenStreetMap with natural features */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Optional: Add a subtle highlight over the valley area */}
        <TileLayer
          url="https://tiles.stadiamaps.com/tiles/stamen_toner_hybrid/{z}/{x}/{y}{r}.png"
          opacity={0.1}
          zIndex={1}
        />

        {locations.map((location) => {
          const currentStatus = getCurrentBusyStatus(location) || { 
            status: 'moderate' as const, 
            estimatedPeople: 0 
          };
          
          return (
            <Marker
              key={location.id}
              position={[location.lat, location.lng]}
              icon={createCustomIcon(location)}
              eventHandlers={{
                mouseover: (e) => {
                  e.target.openPopup();
                },
              }}
              aria-label={`${location.name} - ${currentStatus.status}`}
            >
              <Popup closeButton={false} className="custom-popup">
                <div className="text-center p-3 min-w-[200px]">
                  <p className="font-bold text-lg mb-1 flex items-center justify-center gap-2">
                    <span className="text-2xl">{location.emoji}</span>
                    {location.name}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    {location.address}
                  </p>
                  <p className="text-sm font-semibold mb-3" style={{ color: getBusyStatusColor(currentStatus.status) }}>
                    Now: {currentStatus.status} ({currentStatus.estimatedPeople} people)
                  </p>
                  <button
                    onClick={() => onLocationClick(location)}
                    className="w-full px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-colors shadow-md hover:shadow-lg"
                  >
                    📊 More Details
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
        
        <MapUpdater locations={locations} />
      </MapContainer>
    </div>
  );
}