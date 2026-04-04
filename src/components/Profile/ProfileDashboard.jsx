import { useState, useEffect } from 'react';
import { Phone, MapPin, LogOut, Trophy, Award, Users, Target, Loader2, Home, ExternalLink, Building2, Map, Wind } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { getStateInfo } from '../../utils/stateData';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const homeIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Component to dynamically update map center
function MapUpdater({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        if (center) map.flyTo(center, zoom || 13);
    }, [center, map, zoom]);
    return null;
}

export default function ProfileDashboard({ citizen, handleLogout }) {
    const [currentPos, setCurrentPos] = useState(null);
    const [addressName, setAddressName] = useState('');
    const [currentStateInfo, setCurrentStateInfo] = useState(null);
    const [isLocating, setIsLocating] = useState(true);
    const [aqi, setAqi] = useState(null);
    const [isAqiLoading, setIsAqiLoading] = useState(true);

    const registeredStateInfo = getStateInfo(citizen.state);
    const registeredPos = citizen.registeredLat && citizen.registeredLng
        ? [citizen.registeredLat, citizen.registeredLng]
        : registeredStateInfo
            ? [registeredStateInfo.lat, registeredStateInfo.lng]
            : [28.7041, 77.1025]; // fallback Delhi

    useEffect(() => {
        if (!navigator.geolocation) {
            setIsLocating(false);
            return;
        }
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            setCurrentPos([latitude, longitude]);
            
            try {
                const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
                let addressObj = null;
                let stateFromGeo = null;
                if (apiKey && apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY') {
                    const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`);
                    const data = await res.json();
                    if (data.results?.[0]) {
                        addressObj = data.results[0].formatted_address;
                        const stateComp = data.results[0].address_components?.find(c => c.types.includes('administrative_area_level_1'));
                        if (stateComp) stateFromGeo = stateComp.long_name;
                    }
                } else {
                    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await res.json();
                    if (data.display_name) addressObj = data.display_name;
                    if (data.address?.state) stateFromGeo = data.address.state;
                }
                if (addressObj) {
                    const parts = addressObj.split(',');
                    const detailedAddress = parts.slice(0, 4).join(',').trim();
                    setAddressName(detailedAddress || addressObj);
                }
                if (stateFromGeo) {
                    setCurrentStateInfo(getStateInfo(stateFromGeo));
                }
            } catch (err) { }
            
            // RapidAPI AQI Fetch
            try {
                const aqRes = await fetch(`https://air-quality.p.rapidapi.com/current/airquality?lon=${longitude}&lat=${latitude}`, {
                    headers: {
                        'x-rapidapi-host': 'air-quality.p.rapidapi.com',
                        'x-rapidapi-key': '5c91907de5msheebc22cfc04c124p15d91fjsn1cd0c51f05ac'
                    }
                });
                const aqData = await aqRes.json();
                
                if (aqRes.ok && aqData?.data?.[0]?.aqi) {
                    setAqi(aqData.data[0].aqi);
                } else if (aqRes.ok && aqData?.aqi) {
                    setAqi(aqData.aqi);
                } else {
                    // Fallback to open-meteo if unsubscribed
                    const fallbackRes = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=european_aqi`);
                    const fallbackData = await fallbackRes.json();
                    setAqi(fallbackData.current?.european_aqi || 55);
                }
            } catch (err) { 
                setAqi(55); // Fallback safe value
            } finally {
                setIsAqiLoading(false);
            }
            
            setIsLocating(false);
        }, () => {
            setIsLocating(false);
            setIsAqiLoading(false);
        });
    }, []);

    const getAqiDetails = (val) => {
        if (!val) return { label: 'Unknown', color: 'text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', border: 'border-slate-200 dark:border-slate-700' };
        if (val <= 50) return { label: 'Good', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10', border: 'border-emerald-200 dark:border-emerald-500/20' };
        if (val <= 100) return { label: 'Moderate', color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-500/10', border: 'border-yellow-200 dark:border-yellow-500/20' };
        if (val <= 150) return { label: 'Sensitive', color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-500/10', border: 'border-orange-200 dark:border-orange-500/20' };
        if (val <= 200) return { label: 'Unhealthy', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-500/10', border: 'border-red-200 dark:border-red-500/20' };
        if (val <= 300) return { label: 'Very Unhealthy', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-500/10', border: 'border-purple-200 dark:border-purple-500/20' };
        return { label: 'Hazardous', color: 'text-rose-700 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-500/10', border: 'border-rose-200 dark:border-rose-500/20' };
    };
    const aqiInfo = getAqiDetails(aqi);

    return (
        <div className="flex flex-col gap-6 mb-6">
            {/* --- TOP HEADER CARD --- */}
            <div className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="p-5 sm:p-6 bg-gradient-to-br from-emerald-500 to-emerald-700 dark:from-emerald-600 dark:to-emerald-900 text-white">
                    <div className="flex items-start gap-4">
                        {/* Avatar */}
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white/20 flex items-center justify-center text-2xl sm:text-3xl font-black shrink-0 shadow-inner">
                            {citizen.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h2 className="text-xl sm:text-2xl font-bold text-white m-0 truncate">
                                    {citizen.name}
                                </h2>
                                <span className="hidden sm:inline px-2 py-0.5 rounded-full bg-white/20 text-[9px] font-bold tracking-widest uppercase shrink-0">
                                    VERIFIED CITIZEN
                                </span>
                            </div>
                            <div className="flex flex-col gap-2 mt-2 text-xs sm:text-sm text-emerald-100/90 font-medium">
                                <span className="flex items-center gap-1">
                                    <Phone className="w-3.5 h-3.5 shrink-0" /> {citizen.phone}
                                </span>
                                <div className="flex flex-col gap-3 bg-black/10 rounded-xl p-3 shadow-inner border border-white/10 mt-1">
                                    {/* Registered Location */}
                                    <div className="flex items-start gap-2.5">
                                        <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/5">
                                            <Home className="w-3.5 h-3.5 text-white/70" /> 
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-white/50 text-[9px] tracking-widest uppercase font-black leading-none mb-1">REGISTERED HOME</div>
                                            <div className="text-white text-sm font-semibold leading-tight">{citizen.address || 'Delhi, India'}</div>
                                        </div>
                                    </div>

                                    <div className="h-px w-full bg-white/5"></div>

                                    {/* Live GPS Location */}
                                    <div className="flex items-start gap-2.5">
                                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/20">
                                            <MapPin className="w-3.5 h-3.5 text-amber-400" /> 
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <div className="text-amber-400/70 text-[9px] tracking-widest uppercase font-black leading-none">LIVE SATELLITE FEED</div>
                                                {isLocating && <Loader2 className="w-2.5 h-2.5 animate-spin text-amber-400" />}
                                            </div>
                                            <div className="text-amber-50 text-sm font-bold leading-tight">
                                                {isLocating ? 'Determining precise coordinates...' : (addressName || 'Active GPS Signal...')}
                                            </div>
                                            {!isLocating && addressName && (
                                                <div className="text-[10px] text-emerald-400/80 font-bold mt-1.5 flex items-center gap-1 uppercase tracking-tighter">
                                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
                                                    Signal Strength: High Precision
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Logout */}
                        <div className="flex items-center shrink-0">
                            <button 
                                onClick={handleLogout} 
                                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border-none text-white cursor-pointer flex items-center justify-center transition-all active:scale-95 shadow-sm"
                                title="Logout"
                            >
                                <LogOut className="w-4.5 h-4.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Info strip */}
                <div className="px-5 sm:px-6 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
                    <span className="text-slate-500 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span> Blood Group: <span className="text-slate-800 dark:text-white font-bold">{citizen.bloodGroup || 'O+'}</span>
                    </span>
                    <span className="text-slate-500 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400"></span> Aadhaar: <span className="text-slate-800 dark:text-white font-bold">•••• {citizen.aadhaar?.slice(-4) || 'XXXX'}</span>
                    </span>
                    <span className="text-slate-500 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Registered Ward: <span className="text-emerald-700 font-bold">{citizen.ward}</span>
                    </span>
                </div>
            </div>

            {/* --- REGISTERED WARD MAP + STATE DETAILS --- */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-slate-700 bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-800">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 m-0">
                        <Building2 className="w-5 h-5 text-indigo-500" /> Registered Ward — {citizen.state || 'Delhi'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 m-0 font-medium">District: {citizen.district || 'North Delhi'}</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                    {/* Map */}
                    <div className="lg:col-span-3 h-[300px] sm:h-[350px] relative z-0">
                        <MapContainer center={registeredPos} zoom={11} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <Marker position={registeredPos} icon={homeIcon}>
                                <Popup>
                                    <div className="font-sans">
                                        <h4 className="font-bold text-sm m-0 text-indigo-600">📍 Registered Location</h4>
                                        <p className="text-xs text-slate-700 m-0 mt-1 font-medium">{citizen.address || citizen.ward}</p>
                                        <p className="text-[10px] text-slate-400 m-0 mt-1">{citizen.state}, {citizen.pincode}</p>
                                    </div>
                                </Popup>
                            </Marker>
                        </MapContainer>
                    </div>
                    {/* Details Panel */}
                    <div className="lg:col-span-2 p-5 sm:p-6 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-slate-700">
                        {/* Your Location */}
                        <div>
                            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-1.5 m-0">
                                <MapPin className="w-4 h-4 text-orange-500" /> Your Location
                            </h4>
                            <div className="space-y-2.5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> State</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{citizen.state || 'Delhi'}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> District</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{citizen.district || 'North Delhi'}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> City</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{citizen.city || 'New Delhi'}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500 flex items-center gap-1.5"><Map className="w-3.5 h-3.5" /> Pincode</span>
                                    <span className="font-bold text-slate-800 dark:text-white">{citizen.pincode || '110085'}</span>
                                </div>
                            </div>
                        </div>

                        {/* State Services */}
                        {registeredStateInfo && (
                            <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
                                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1 flex items-center gap-1.5 m-0">
                                    <ExternalLink className="w-4 h-4 text-emerald-500" /> State Services
                                </h4>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-3 m-0">STATE & UT PORTALS</p>
                                <div className="space-y-2">
                                    <a href={registeredStateInfo.portal} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors no-underline p-2 rounded-lg hover:bg-emerald-50 border border-transparent hover:border-emerald-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                        <span className="font-medium">Official Portal — {new URL(registeredStateInfo.portal).hostname}</span>
                                    </a>
                                    <a href={registeredStateInfo.police} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors no-underline p-2 rounded-lg hover:bg-emerald-50 border border-transparent hover:border-emerald-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                        <span className="font-medium">{citizen.state || 'Delhi'} Police</span>
                                    </a>
                                    <a href={registeredStateInfo.eDistrict} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors no-underline p-2 rounded-lg hover:bg-emerald-50 border border-transparent hover:border-emerald-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                        <span className="font-medium">e-District Services</span>
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* --- CURRENT LIVE LOCATION MAP --- */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-amber-50 to-white">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 m-0">
                        <MapPin className="w-5 h-5 text-amber-500" /> My Current Location
                        {isLocating && <Loader2 className="w-4 h-4 animate-spin text-amber-500" />}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 m-0 font-medium">
                        {isLocating ? 'Acquiring GPS signal...' : (addressName || 'Live GPS position detected during login')}
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                    {/* Map */}
                    <div className="lg:col-span-3 h-[300px] sm:h-[350px] relative z-0">
                        <MapContainer center={currentPos || registeredPos} zoom={15} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <MapUpdater center={currentPos} zoom={15} />
                            {currentPos && (
                                <Marker position={currentPos}>
                                    <Popup>
                                        <div className="font-sans">
                                            <h4 className="font-bold text-sm m-0 text-amber-600">📍 You Are Here</h4>
                                            <p className="text-xs text-slate-700 m-0 mt-1 font-medium">{addressName || 'Current position'}</p>
                                        </div>
                                    </Popup>
                                </Marker>
                            )}
                        </MapContainer>
                    </div>
                    {/* Details Panel */}
                    <div className="lg:col-span-2 p-5 sm:p-6 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-slate-100">
                        <div>
                            <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5 m-0">
                                <Target className="w-4 h-4 text-amber-500" /> Live Location Details
                            </h4>
                            {isLocating ? (
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Acquiring high-precision coordinates...</span>
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Address</span>
                                        <span className="font-bold text-slate-800 text-right max-w-[60%] truncate">{addressName || 'N/A'}</span>
                                    </div>
                                    {currentPos && (
                                        <>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-slate-500">Latitude</span>
                                                <span className="font-mono font-bold text-slate-800 text-xs">{currentPos[0].toFixed(6)}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-slate-500">Longitude</span>
                                                <span className="font-mono font-bold text-slate-800 text-xs">{currentPos[1].toFixed(6)}</span>
                                            </div>
                                        </>
                                    )}
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Status</span>
                                        <span className="flex items-center gap-1 text-emerald-600 font-bold text-xs">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                            Active
                                        </span>
                                    </div>
                                    
                                    {/* --- AQI Widget --- */}
                                    <div className={`mt-3 p-3 rounded-xl border flex items-center justify-between ${aqiInfo.bg} ${aqiInfo.border}`}>
                                        <div className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full bg-white/50 dark:bg-slate-800/50 flex items-center justify-center ${aqiInfo.color}`}>
                                                <Wind className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className={`text-[10px] font-black uppercase tracking-wider ${aqiInfo.color} opacity-80 leading-none mb-1`}>Air Quality (AQI)</div>
                                                <div className={`text-sm font-bold ${aqiInfo.color} leading-tight`}>{isAqiLoading ? 'Fetching...' : aqiInfo.label}</div>
                                            </div>
                                        </div>
                                        <div className={`text-2xl font-black ${aqiInfo.color}`}>
                                            {isAqiLoading ? '--' : aqi}
                                        </div>
                                    </div>
                                    
                                </div>
                            )}
                        </div>

                        {/* Current Location State Services */}
                        {currentStateInfo && (
                            <div className="border-t border-slate-100 pt-4">
                                <h4 className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-1.5 m-0">
                                    <ExternalLink className="w-4 h-4 text-amber-500" /> Local Services
                                </h4>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-3 m-0">CURRENT STATE PORTALS</p>
                                <div className="space-y-2">
                                    <a href={currentStateInfo.portal} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-amber-600 transition-colors no-underline p-2 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                        <span className="font-medium">Official Portal — {new URL(currentStateInfo.portal).hostname}</span>
                                    </a>
                                    <a href={currentStateInfo.police} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-amber-600 transition-colors no-underline p-2 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                        <span className="font-medium">{currentStateInfo.name} Police</span>
                                    </a>
                                    <a href={currentStateInfo.eDistrict} target="_blank" rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-amber-600 transition-colors no-underline p-2 rounded-lg hover:bg-amber-50 border border-transparent hover:border-amber-100">
                                        <ExternalLink className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                        <span className="font-medium">e-District Services</span>
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* --- CIVIC SCORE & LEADERBOARD --- */}
            <div className="grid grid-cols-1 gap-6">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full -z-10"></div>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 m-0">
                            <Trophy className="w-5 h-5 text-amber-500" /> Civic Impact Score
                        </h3>
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider rounded-lg">
                            Gold Tier
                        </span>
                    </div>

                    <div className="flex items-center gap-6 mb-8">
                        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                <path className="text-slate-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                <path className="text-amber-400" strokeWidth="3" strokeDasharray="85, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-2xl font-black text-slate-800 leading-none">{citizen.points || 0}</span>
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">PTS</span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-slate-700 m-0 mb-1 leading-tight">Great Job, {citizen.name?.split(' ')[0]}!</h4>
                            <p className="text-sm text-slate-500 m-0 leading-relaxed">You are in the top 5% of active citizens in your ward. Keep reporting issues to reach Platinum.</p>
                        </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mt-auto">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Ward Leaderboard</span>
                            <span className="text-xs font-semibold text-emerald-600 cursor-pointer hover:underline">View All</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-3"><span className="w-5 font-bold text-slate-400">1</span><span className="font-medium text-slate-700">Amit Kumar</span></div>
                                <span className="font-bold text-slate-800">520 <span className="text-[10px] text-slate-400 font-normal">pts</span></span>
                            </div>
                            <div className="flex items-center justify-between text-sm bg-amber-50 -mx-2 px-2 py-1.5 rounded-lg border border-amber-100/50">
                                <div className="flex items-center gap-3"><span className="w-5 font-bold text-amber-500">2</span><span className="font-bold text-amber-700">You</span></div>
                                <span className="font-black text-amber-600">{citizen.points || 450} <span className="text-[10px] text-amber-600/60 font-medium">pts</span></span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-3"><span className="w-5 font-bold text-slate-400">3</span><span className="font-medium text-slate-700">Pooja Sharma</span></div>
                                <span className="font-bold text-slate-800">410 <span className="text-[10px] text-slate-400 font-normal">pts</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
