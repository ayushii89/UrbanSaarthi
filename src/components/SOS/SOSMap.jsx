import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { userIcon, makeVehicleIcon } from '../../utils/sosUtils';

function FlyTo({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        if (center) map.flyTo(center, zoom || map.getZoom(), { duration: 1.2 });
    }, [center, zoom, map]);
    return null;
}

export default function SOSMap({ 
    destination, 
    vehiclePos, 
    selectedService, 
    routePath, 
    waypointIdx, 
    routeInfo 
}) {
    return (
        <div className="relative w-full h-[72vh] min-h-[450px] rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
            <MapContainer 
                center={destination} 
                zoom={13} 
                className="h-full w-full" 
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <FlyTo center={destination} zoom={14} />

                {/* User marker */}
                <Marker position={destination} icon={userIcon}>
                    <Popup><div className="font-bold p-1">📍 Your Location</div></Popup>
                </Marker>
                <Circle 
                    center={destination} 
                    radius={500} 
                    pathOptions={{ 
                        color: selectedService.accent, 
                        fillColor: selectedService.accent, 
                        fillOpacity: 0.06, 
                        weight: 1 
                    }} 
                />

                {/* Vehicle marker */}
                {vehiclePos && (
                    <Marker position={vehiclePos} icon={makeVehicleIcon(selectedService.emoji)}>
                        <Popup>
                            <div className="min-w-[160px] p-1 pt-2">
                                <p className="font-black text-slate-900 text-base mb-1">{selectedService.emoji} {selectedService.label}</p>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                                    {routeInfo ? `${routeInfo.distM} m away · ~${routeInfo.durationMin} min` : 'En route…'}
                                </p>
                            </div>
                        </Popup>
                    </Marker>
                )}

                {/* Route polylines */}
                {routePath && waypointIdx > 0 && (
                    <Polyline
                        positions={routePath.slice(0, waypointIdx + 1)}
                        pathOptions={{ color: selectedService.accent, weight: 6, opacity: 0.9, lineCap: 'round', lineJoin: 'round' }}
                    />
                )}
                {routePath && (
                    <Polyline
                        positions={routePath.slice(Math.max(0, waypointIdx))}
                        pathOptions={{ color: '#94a3b8', weight: 4, dashArray: '8 12', opacity: 0.4 }}
                    />
                )}
            </MapContainer>

            {/* Map overlay badge */}
            <div className="absolute top-4 left-4 z-1000 bg-white/95 backdrop-blur-md rounded-2xl p-2 px-4 flex items-center gap-2 shadow-xl border border-slate-200">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse ring-4 ring-red-500/20" />
                <span className="text-xs font-black text-slate-800 tracking-wider">
                    🚨 LIVE TRACKING ACTIVE · GPS OSRM ENGINE
                </span>
            </div>
        </div>
    );
}
