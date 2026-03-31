import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Radio, Locate, Clock, MapPin, Truck, Navigation } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';

const DELHI_CENTER = { lat: 28.6139, lng: 77.2090 };

/* ═══════════════════════════════════════════════
   HAVERSINE (fallback distance)
   ═══════════════════════════════════════════════ */
const haversineKm = (a, b) => {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const sa = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(sa), Math.sqrt(1 - sa));
};

/* ═══════════════════════════════════════════════
   OSRM route fetcher (used for drawing routes & real ETA)
   ═══════════════════════════════════════════════ */
const OSRM = 'https://router.project-osrm.org/route/v1/driving';
async function fetchRoute(from, to) {
    try {
        const url = `${OSRM}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.code === 'Ok' && data.routes?.length > 0) {
            const route = data.routes[0];
            return {
                distM: Math.round(route.distance),
                durationMin: Math.max(1, Math.round(route.duration / 60)),
                path: route.geometry.coordinates.map(c => [c[1], c[0]]), // Leaflet prefers [lat, lng]
            };
        }
    } catch { /* fallback */ }
    return null;
}

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
export default function LiveMapPage() {
    const [userPos, setUserPos] = useState(null);
    const [trucks, setTrucks] = useState([]);
    const [selectedTruck, setSelectedTruck] = useState(null);
    const [locating, setLocating] = useState(true);
    const [locationNote, setLocationNote] = useState(null);
    const [firebaseConnected, setFirebaseConnected] = useState(false);
    const [mapReady, setMapReady] = useState(false);
    const [routes, setRoutes] = useState({});

    // Proximity alert
    const [hasRungBell, setHasRungBell] = useState(false);
    const [proximityAlert, setProximityAlert] = useState(false);
    const audioRef = useRef(new Audio('/bell.mp3'));

    // Leaflet refs
    const mapContainerRef = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef({});
    const userMarkerRef = useRef(null);
    const routePolylineRef = useRef(null);
    const routeCacheRef = useRef({});

    /* ─── Load map via Leaflet ─── */
    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return;

        // Ensure Leaflet is loaded (from index.html CDN)
        if (!window.L) {
            setLocationNote("Leaflet not loaded. Please refresh.");
            setLocating(false);
            return;
        }

        const map = window.L.map(mapContainerRef.current, {
            center: [DELHI_CENTER.lat, DELHI_CENTER.lng],
            zoom: 12,
            zoomControl: false, // We'll add it custom if needed
            attributionControl: false // Hide default attribution to keep it clean, or we can add it later
        });

        // Add standard OSM tile layer
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
        }).addTo(map);

        mapRef.current = map;
        setMapReady(true);
    }, []);

    /* ─── Get user location ─── */
    useEffect(() => {
        if (!navigator.geolocation) {
            setLocationNote('Geolocation not supported');
            setLocating(false);
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (p) => {
                setUserPos({ lat: p.coords.latitude, lng: p.coords.longitude });
                setLocating(false);
            },
            () => {
                setLocationNote('Location denied — showing Delhi default');
                setLocating(false);
            },
            { enableHighAccuracy: true, timeout: 6000 }
        );
        const wid = navigator.geolocation.watchPosition(
            (p) => setUserPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
            () => { },
            { enableHighAccuracy: true, maximumAge: 5000 }
        );
        return () => navigator.geolocation.clearWatch(wid);
    }, []);

    /* ─── Center map on user location initially ─── */
    useEffect(() => {
        if (!mapReady || !mapRef.current) return;
        const pos = userPos || DELHI_CENTER;
        mapRef.current.setView([pos.lat, pos.lng], 13);
    }, [userPos, mapReady]);

    /* ─── Update user marker on map ─── */
    useEffect(() => {
        if (!mapReady || !mapRef.current || !window.L) return;
        const pos = userPos;
        if (!pos) return;

        if (userMarkerRef.current) {
            userMarkerRef.current.setLatLng([pos.lat, pos.lng]);
        } else {
            const icon = window.L.divIcon({
                className: 'custom-user-marker',
                html: `
                    <div style="transform: translate(-50%, -50%);">
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28">
                            <circle cx="14" cy="14" r="12" fill="#10B981" stroke="#fff" stroke-width="3"/>
                            <circle cx="14" cy="14" r="5" fill="#fff"/>
                        </svg>
                    </div>
                `,
                iconSize: [28, 28],
                iconAnchor: [14, 14],
            });

            userMarkerRef.current = window.L.marker([pos.lat, pos.lng], { icon }).addTo(mapRef.current);
            userMarkerRef.current.bindPopup('<div style="font-family:Inter,sans-serif;padding:4px"><b>📍 Your Location</b></div>');
        }
    }, [userPos, mapReady]);

    /* ─── Listen to Firebase RTDB for trucks ─── */
    useEffect(() => {
        const trucksRef = ref(db, 'trucks');
        const unsubscribe = onValue(trucksRef, (snapshot) => {
            setFirebaseConnected(true);
            const data = snapshot.val();
            const list = data ? Object.values(data) : [];
            // Remove stale trucks (no update for 30 seconds)
            const now = Date.now();
            const activeThreshold = 30 * 1000;
            const filtered = list.filter(t => (now - (t.lastUpdate || 0)) < activeThreshold);
            setTrucks(filtered);
        }, () => {
            setFirebaseConnected(false);
        });
        return () => unsubscribe();
    }, []);

    /* ─── Update truck markers on map ─── */
    useEffect(() => {
        if (!mapReady || !mapRef.current || !window.L) return;

        const currentIds = new Set(trucks.map(t => t.id));

        // Remove markers for trucks no longer present
        Object.keys(markersRef.current).forEach(id => {
            if (!currentIds.has(id)) {
                mapRef.current.removeLayer(markersRef.current[id]);
                delete markersRef.current[id];
            }
        });

        // Add or update truck markers
        trucks.forEach(t => {
            if (t.lat == null || t.lng == null) return;

            if (markersRef.current[t.id]) {
                markersRef.current[t.id].setLatLng([t.lat, t.lng]);
            } else {
                const icon = window.L.divIcon({
                    className: 'custom-truck-marker',
                    html: `
                        <div style="transform: translate(-50%, -50%);">
                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40">
                                <circle cx="20" cy="20" r="18" fill="#fffbeb" stroke="#fbbf24" stroke-width="2"/>
                                <text x="20" y="26" text-anchor="middle" font-size="20">🚛</text>
                            </svg>
                        </div>
                    `,
                    iconSize: [40, 40],
                    iconAnchor: [20, 20],
                });

                const marker = window.L.marker([t.lat, t.lng], { icon }).addTo(mapRef.current);
                marker.bindPopup(`<div style="font-family:Inter,sans-serif;min-width:180px;padding:6px">
                    <p style="font-weight:800;font-size:14px;margin:0 0 4px">🚛 ${t.driverName || 'Truck'}</p>
                    <p style="color:#64748b;font-size:11px;margin:0">${t.id} · ${t.plate || ''}</p>
                    <p style="color:#475569;font-size:12px;margin:4px 0">Ward: <b>${t.ward || '-'}</b> · Area: <b>${t.area || '-'}</b></p>
                </div>`);

                marker.on('click', () => {
                    setSelectedTruck(t);
                    mapRef.current.setView([t.lat, t.lng], 15);
                });

                markersRef.current[t.id] = marker;
            }
        });
    }, [trucks, mapReady]);

    /* ─── Fetch OSRM routes ─── */
    const origin = userPos || DELHI_CENTER;
    useEffect(() => {
        if (trucks.length === 0) { setRoutes({}); return; }

        const fetchRoutes = async () => {
            const newRoutes = {};
            const fromKey = `${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}`;

            for (const t of trucks) {
                if (t.lat == null || t.lng == null) continue;
                const toKey = `${t.lat.toFixed(4)},${t.lng.toFixed(4)}`;
                const cached = routeCacheRef.current[t.id];

                if (cached && cached.fromKey === fromKey && cached.toKey === toKey) {
                    newRoutes[t.id] = cached;
                    continue;
                }

                const route = await fetchRoute(origin, { lat: t.lat, lng: t.lng });
                if (route) {
                    route.fromKey = fromKey;
                    route.toKey = toKey;
                    routeCacheRef.current[t.id] = route;
                    newRoutes[t.id] = route;
                } else {
                    const dist = haversineKm(origin, { lat: t.lat, lng: t.lng });
                    newRoutes[t.id] = {
                        distM: Math.round(dist * 1000),
                        durationMin: Math.max(1, Math.round((dist / Math.max(t.speed || 15, 15)) * 60)),
                        path: null, fromKey, toKey,
                    };
                    routeCacheRef.current[t.id] = newRoutes[t.id];
                }
            }
            setRoutes(newRoutes);
        };

        fetchRoutes();
        const interval = setInterval(fetchRoutes, 3000);
        return () => clearInterval(interval);
    }, [trucks, origin.lat, origin.lng]);

    /* ─── Draw route polyline on map ─── */
    useEffect(() => {
        if (!mapReady || !mapRef.current || !window.L) return;

        // Remove old polyline
        if (routePolylineRef.current) {
            mapRef.current.removeLayer(routePolylineRef.current);
            routePolylineRef.current = null;
        }

        if (!selectedTruck) return;

        const route = routes[selectedTruck.id];
        if (route?.path) {
            routePolylineRef.current = window.L.polyline(route.path, {
                color: '#3b82f6',
                weight: 5,
                opacity: 0.8,
            }).addTo(mapRef.current);
        } else if (selectedTruck.lat != null && selectedTruck.lng != null) {
            routePolylineRef.current = window.L.polyline(
                [[origin.lat, origin.lng], [selectedTruck.lat, selectedTruck.lng]],
                {
                    color: '#94a3b8',
                    weight: 4,
                    dashArray: '8, 6',
                    opacity: 0.7,
                }
            ).addTo(mapRef.current);
        }
    }, [selectedTruck, routes, mapReady, origin]);

    /* ─── Keep selected truck up-to-date with latest data ─── */
    useEffect(() => {
        if (selectedTruck) {
            const up = trucks.find(t => t.id === selectedTruck.id);
            if (up) setSelectedTruck(up);
            else setSelectedTruck(null);
        }
    }, [trucks]);

    /* ─── Computed trucks with distance ─── */
    const trucksWithDistance = useMemo(() =>
        trucks
            .filter(t => t.lat != null && t.lng != null)
            .map(t => {
                const route = routes[t.id];
                const distM = route ? route.distM : Math.round(haversineKm(origin, { lat: t.lat, lng: t.lng }) * 1000);
                const etaMin = route ? route.durationMin : Math.max(1, Math.round(((distM / 1000) / Math.max(t.speed || 15, 15)) * 60));
                const hasRoad = route?.path != null;
                return { ...t, distM, etaMin, hasRoad };
            })
            .sort((a, b) => a.distM - b.distM),
        [trucks, origin, routes]
    );

    const nearest = trucksWithDistance[0] || null;

    const recenter = useCallback(() => {
        if (mapRef.current) {
            const pos = userPos || DELHI_CENTER;
            mapRef.current.setView([pos.lat, pos.lng], 14);
        }
    }, [userPos]);

    /* ─── Proximity Alert (<50m) ─── */
    useEffect(() => {
        if (!nearest) return;
        if (nearest.distM > 100) {
            setHasRungBell(false);
            setProximityAlert(false);
        }
        if (nearest.distM <= 50 && !hasRungBell) {
            audioRef.current.play().catch(() => { });
            setProximityAlert(true);
            setHasRungBell(true);
            setTimeout(() => setProximityAlert(false), 10000);
        }
    }, [nearest, hasRungBell]);

    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '5.5rem', paddingBottom: '0.5rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 50%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center', marginBottom: '1rem' }}>
                        <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(59,130,246,0.1)', color: '#3b82f6', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '0.75rem' }}>
                            <Navigation style={{ width: '0.75rem', height: '0.75rem', display: 'inline', marginRight: '0.25rem', verticalAlign: 'middle' }} />
                            Live GPS · OpenStreetMap · Real-time
                        </span>
                        <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', fontWeight: 300, color: '#0f172a', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                            Truck {' '}
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #3b82f6, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tracker</span>
                        </h1>
                        <p style={{ fontSize: '0.9375rem', color: '#64748b', maxWidth: '36rem', margin: '0 auto', fontWeight: 500 }}>
                            Real-time GPS with OSRM routes. Powered by Leaflet Maps + Firebase — live every second.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Proximity Alert */}
            {proximityAlert && (
                <motion.div
                    initial={{ opacity: 0, y: -50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    style={{
                        position: 'fixed', top: '5.5rem', left: '50%', transform: 'translateX(-50%)', zIndex: 1000,
                        background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff',
                        padding: '1rem 1.5rem', borderRadius: '1rem',
                        boxShadow: '0 10px 30px rgba(16, 185, 129, 0.4), 0 0 0 4px rgba(16, 185, 129, 0.2)',
                        display: 'flex', alignItems: 'center', gap: '0.75rem',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}
                >
                    <div style={{ fontSize: '1.5rem', animation: 'wiggle 2s infinite' }}>🔔</div>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: '1.0625rem' }}>Truck Approaching!</div>
                        <div style={{ fontSize: '0.8125rem', opacity: 0.9 }}>The garbage truck is within 50 meters of you.</div>
                    </div>
                </motion.div>
            )}

            <section style={{ paddingBottom: '2rem' }}>
                <div style={{ maxWidth: '90rem', margin: '0 auto', padding: '0 1rem' }}>
                    <div className="map-layout" style={{ gap: '0.75rem' }}>
                        {/* MAP */}
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
                            className="map-container-resp"
                            style={{ position: 'relative', borderRadius: '1.25rem', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 20px 50px rgba(0,0,0,0.08)', height: '72vh', minHeight: '500px' }}
                        >
                            {(locating && !mapReady) ? (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#f8fafc', flexDirection: 'column', gap: '1rem' }}>
                                    <div style={{ width: '3rem', height: '3rem', border: '3px solid #e2e8f0', borderTopColor: '#3b82f6', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                                    <p style={{ color: '#64748b', fontWeight: 600, fontSize: '0.875rem' }}>Loading OpenStreetMap…</p>
                                </div>
                            ) : null}

                            {/* Leaflet container needs a valid height */}
                            <div id="leaflet-map-container" ref={mapContainerRef} style={{ height: '100%', width: '100%', visibility: (locating && !mapReady) ? 'hidden' : 'visible' }} />

                            {/* Status overlays */}
                            <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderRadius: '0.625rem', padding: '0.375rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.06)' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: firebaseConnected ? '#10B981' : '#ef4444', boxShadow: `0 0 0 3px ${firebaseConnected ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)'}`, display: 'inline-block' }} />
                                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b' }}>🗺️ Leaflet Live · Firebase RTDB</span>
                                </div>
                                {locationNote && (
                                    <div style={{ background: 'rgba(255,251,235,0.95)', backdropFilter: 'blur(12px)', borderRadius: '0.625rem', padding: '0.375rem 0.75rem', fontSize: '0.6875rem', fontWeight: 600, color: '#92400e', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', border: '1px solid #fde68a' }}>
                                        ⚠ {locationNote}
                                    </div>
                                )}
                            </div>

                            {nearest ? (
                                <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', zIndex: 1000, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderRadius: '0.75rem', padding: '0.75rem 1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.06)', maxWidth: '240px' }}>
                                    <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 4px' }}>Nearest Truck {nearest.hasRoad ? '(road)' : ''}</p>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 900, color: '#10B981', margin: '0 0 2px' }}>{nearest.distM} m away</p>
                                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#475569', margin: 0 }}>ETA: ~{nearest.etaMin} min</p>
                                </div>
                            ) : (
                                <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', zIndex: 1000, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', borderRadius: '0.75rem', padding: '0.75rem 1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.06)', maxWidth: '240px' }}>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8', margin: 0 }}>No trucks online yet</p>
                                </div>
                            )}

                            <button onClick={recenter} title="Re-center" style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', zIndex: 1000, width: '2.5rem', height: '2.5rem', borderRadius: '0.625rem', background: '#fff', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="recenter-btn">
                                <Locate style={{ width: '1rem', height: '1rem', color: '#3b82f6' }} />
                            </button>

                            <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 1000, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)', borderRadius: '0.625rem', padding: '0.375rem 0.75rem', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.06)', textAlign: 'center' }}>
                                <span style={{ fontSize: '0.5625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live Trucks</span>
                                <p style={{ fontSize: '1.125rem', fontWeight: 900, color: trucks.length > 0 ? '#3b82f6' : '#94a3b8', margin: 0 }}>{trucks.length}</p>
                            </div>
                        </motion.div>

                        {/* SIDEBAR */}
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }} style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', maxHeight: '72vh', overflowY: 'auto' }}>
                            {trucks.length === 0 ? (
                                <div style={{ borderRadius: '1rem', padding: '2.5rem 1.5rem', background: '#fff', border: '1px solid #f1f5f9', boxShadow: '0 4px 16px rgba(0,0,0,0.04)', textAlign: 'center' }}>
                                    <Truck style={{ width: '3rem', height: '3rem', color: '#cbd5e1', margin: '0 auto 1rem' }} />
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#334155', margin: '0 0 0.5rem' }}>No Trucks Online</h3>
                                    <p style={{ fontSize: '0.875rem', color: '#94a3b8', margin: '0 0 0.5rem', lineHeight: 1.6 }}>
                                        No garbage trucks are currently active. Trucks appear here automatically when drivers start their routes.
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 600 }}>Check back during collection hours</p>
                                </div>
                            ) : (
                                <>
                                    {nearest && (
                                        <div style={{ borderRadius: '1rem', padding: '1.25rem', background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff', boxShadow: '0 8px 24px rgba(59,130,246,0.25)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                                <Truck style={{ width: '1.25rem', height: '1.25rem' }} />
                                                <span style={{ fontSize: '0.9375rem', fontWeight: 800 }}>Nearest Truck</span>
                                                {nearest.hasRoad && <span style={{ fontSize: '0.5rem', background: 'rgba(255,255,255,0.2)', padding: '0.125rem 0.375rem', borderRadius: '9999px', fontWeight: 700 }}>🛣️ ROAD</span>}
                                            </div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                                <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.625rem', padding: '0.625rem', textAlign: 'center' }}>
                                                    <MapPin style={{ width: '0.875rem', height: '0.875rem', margin: '0 auto 0.25rem', opacity: 0.8 }} />
                                                    <p style={{ fontSize: '1.125rem', fontWeight: 900 }}>{nearest.distM}<span style={{ fontSize: '0.625rem', opacity: 0.7 }}> m</span></p>
                                                    <p style={{ fontSize: '0.5625rem', opacity: 0.7, fontWeight: 600 }}>Road Distance</p>
                                                </div>
                                                <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.625rem', padding: '0.625rem', textAlign: 'center' }}>
                                                    <Clock style={{ width: '0.875rem', height: '0.875rem', margin: '0 auto 0.25rem', opacity: 0.8 }} />
                                                    <p style={{ fontSize: '1.125rem', fontWeight: 900 }}>{nearest.etaMin}<span style={{ fontSize: '0.625rem', opacity: 0.7 }}> min</span></p>
                                                    <p style={{ fontSize: '0.5625rem', opacity: 0.7, fontWeight: 600 }}>Road ETA</p>
                                                </div>
                                            </div>
                                            <p style={{ fontSize: '0.75rem', opacity: 0.8, fontWeight: 600 }}>{nearest.driverName} • {nearest.ward}</p>
                                            <p style={{ fontSize: '0.6875rem', fontFamily: 'monospace', opacity: 0.6, marginTop: '0.25rem' }}>{nearest.id} • {nearest.plate}</p>
                                        </div>
                                    )}

                                    <div className="glass-card" style={{ borderRadius: '0.875rem', padding: '1rem' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', display: 'block' }}>
                                            <Navigation style={{ width: '0.625rem', height: '0.625rem', display: 'inline', marginRight: '0.25rem', verticalAlign: 'middle' }} />
                                            Sorted by Road Distance
                                        </span>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                            {trucksWithDistance.map((t) => (
                                                <button key={t.id} onClick={() => { setSelectedTruck(t); if (mapRef.current) { mapRef.current.setView([t.lat, t.lng], 15); } }}
                                                    style={{
                                                        width: '100%', display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.625rem 0.75rem', borderRadius: '0.625rem',
                                                        border: selectedTruck?.id === t.id ? '1px solid #bfdbfe' : '1px solid #f1f5f9',
                                                        background: selectedTruck?.id === t.id ? '#eff6ff' : '#fff', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                                                    }}
                                                >
                                                    <div style={{ width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem', background: '#fffbeb', border: '1px solid #fde68a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', flexShrink: 0 }}>🚛</div>
                                                    <div style={{ flex: 1, minWidth: 0 }}>
                                                        <p style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#1e293b', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.driverName} — {t.ward}</p>
                                                        <p style={{ fontSize: '0.6875rem', color: '#94a3b8', margin: 0 }}>{t.id} • {t.plate}{t.hasRoad && <span style={{ color: '#3b82f6', marginLeft: '0.25rem' }}>🛣️</span>}</p>
                                                    </div>
                                                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                                        <p style={{ fontSize: '0.8125rem', fontWeight: 900, color: '#3b82f6', margin: 0 }}>{t.distM} m</p>
                                                        <p style={{ fontSize: '0.625rem', color: '#64748b', margin: 0 }}>~{t.etaMin} min</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            <div style={{ borderRadius: '0.875rem', background: '#0f172a', border: '1px solid #1e293b', padding: '0.875rem', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.375rem' }}>
                                    <Radio style={{ width: '0.75rem', height: '0.75rem', color: '#60a5fa' }} />
                                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#60a5fa', letterSpacing: '0.05em' }}>MCD COLLECTION SCHEDULE</span>
                                </div>
                                <div style={{ overflow: 'hidden', position: 'relative' }}>
                                    <div style={{ position: 'absolute', top: 0, left: 0, width: '1rem', height: '100%', background: 'linear-gradient(90deg, #0f172a, transparent)', zIndex: 10 }} />
                                    <div style={{ position: 'absolute', top: 0, right: 0, width: '1rem', height: '100%', background: 'linear-gradient(270deg, #0f172a, transparent)', zIndex: 10 }} />
                                    <p className="animate-ticker" style={{ fontSize: '0.75rem', fontWeight: 500, color: '#e2e8f0', whiteSpace: 'nowrap' }}>
                                        <span style={{ color: '#60a5fa' }}>●</span> Morning: 6 AM – 10 AM • <span style={{ color: '#fbbf24' }}>●</span> Evening: 4 PM – 8 PM • <span style={{ color: '#60a5fa' }}>●</span> Dry waste: Mon / Wed / Fri • Wet waste: Daily
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                @keyframes wiggle { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
                .recenter-btn:hover { background: #eff6ff !important; transform: scale(1.05); }
                /* Optional Leaflet overrides to match aesthetic */
                .leaflet-container { background: #f8fafc; font-family: 'Sora', sans-serif; }
                .leaflet-popup-content-wrapper { border-radius: 0.75rem; box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
                .leaflet-popup-tip { background: #fff; }
                .custom-user-marker { background: transparent; border: none; }
                .custom-truck-marker { background: transparent; border: none; }
            `}</style>
        </PageTransition>
    );
}
