import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Ride } from '../types';
import { renderToStaticMarkup } from 'react-dom/server';
import { MapPin, Navigation, Building2, Car } from 'lucide-react';

interface InteractiveMapProps {
  rides: Ride[];
}

const OFFICE_LOCATION: [number, number] = [28.6280, 77.3649]; // Noida Sector 62

// Fix default Leaflet icon issues
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Helper to create custom HTML markers
const createCustomIcon = (icon: React.ReactNode, bgColor: string = 'white', borderColor: string = 'gray-200', size: number = 32) => {
    const html = renderToStaticMarkup(
        <div className={`relative flex items-center justify-center w-full h-full rounded-full shadow-lg border-2 border-white`} style={{ backgroundColor: bgColor }}>
            {icon}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white"></div>
        </div>
    );
    
    return L.divIcon({
        html: html,
        className: 'custom-div-icon',
        iconSize: [size, size],
        iconAnchor: [size/2, size + 5], // Bottom center anchor
        popupAnchor: [0, -size],
    });
};

// Icons
const officeIcon = createCustomIcon(<Building2 className="w-5 h-5 text-white" />, '#004a99', 'white');
const userIcon = createCustomIcon(<Navigation className="w-4 h-4 text-white" />, '#ef4444', 'white', 28);
const rideIcon = createCustomIcon(<Car className="w-5 h-5 text-primary" />, 'white', 'primary');

// Component to handle map center updates
const RecenterMap = ({ center }: { center: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        if (center) map.setView(center, 13);
    }, [center, map]);
    return null;
};

const InteractiveMap: React.FC<InteractiveMapProps> = ({ rides }) => {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.warn("Location access denied, defaulting to office.");
          setUserLocation(OFFICE_LOCATION); 
        }
      );
    } else {
        setUserLocation(OFFICE_LOCATION);
    }
  }, []);

  // Default to office if user location isn't ready, but don't crash
  const centerPosition = userLocation || OFFICE_LOCATION;

  return (
    <div className="h-full w-full relative z-0 rounded-xl overflow-hidden bg-gray-100">
        <MapContainer 
            center={centerPosition} 
            zoom={12} 
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
        >
            {/* Using CartoDB Voyager tiles for a cleaner, corporate look */}
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            />
            
            {/* Office Marker */}
            <Marker position={OFFICE_LOCATION} icon={officeIcon}>
                <Popup className="font-sans">
                    <div className="text-center">
                        <strong className="text-primary block mb-1">Office HQ</strong>
                        <span className="text-xs text-gray-500">Noida Corporate Park</span>
                    </div>
                </Popup>
            </Marker>

            {/* User Marker */}
            {userLocation && (
                <Marker position={userLocation} icon={userIcon}>
                    <Popup>You are here</Popup>
                </Marker>
            )}

            {/* Ride Markers */}
            {rides.map(ride => (
                ride.originCoords && (
                    <Marker key={ride.id} position={[ride.originCoords.lat, ride.originCoords.lng]} icon={rideIcon}>
                        <Popup>
                            <div className="p-1 min-w-[150px]">
                                <div className="flex items-center gap-2 mb-2 border-b border-gray-100 pb-2">
                                    <img src={ride.driver.avatarUrl} className="w-8 h-8 rounded-full" alt="Driver"/>
                                    <div>
                                        <strong className="block text-sm font-display text-gray-900">{ride.driver.name}</strong>
                                        <span className="text-[10px] text-gray-500">{ride.driver.role}</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Match:</span>
                                        <span className="font-bold text-green-600">{ride.matchScore}%</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-500">Seats:</span>
                                        <span className="font-medium">{ride.seatsAvailable}</span>
                                    </div>
                                    <button className="w-full mt-2 bg-primary text-white text-xs py-1.5 rounded hover:bg-blue-800 transition-colors">
                                        Request Ride
                                    </button>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                )
            ))}

            <RecenterMap center={centerPosition} />
        </MapContainer>
        
        {/* Legend Overlay */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-md z-[400] text-xs border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                <span className="font-medium text-gray-700">Office</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="font-medium text-gray-700">You</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full border border-primary bg-white"></div>
                <span className="font-medium text-gray-700">Available Ride</span>
            </div>
        </div>
    </div>
  );
};

export default InteractiveMap;