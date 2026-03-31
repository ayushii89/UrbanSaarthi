import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Phone, Shield, MapPin, Clock, Navigation, X, AlertTriangle, Siren, Flame, Cross, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const OSRM = 'https://router.project-osrm.org/route/v1/driving';
const DELHI_CENTER = [28.6139, 77.2090];

/* ═══════════════════════════════════════════════
   SERVICES CONFIG
   ═══════════════════════════════════════════════ */
const SERVICES = [
    {
        id: 'ambulance',
        label: 'Ambulance',
        emoji: '🚑',
        number: '102',
        accent: '#ef4444',
        accentLight: 'rgba(239,68,68,0.1)',
        accentGlow: 'rgba(239,68,68,0.25)',
        gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
        description: 'Medical emergency? Get an ambulance dispatched to your exact location with real-time tracking.',
        responseTime: '4–8 min avg',
    },
    {
        id: 'police',
        label: 'Police',
        emoji: '🚔',
        number: '100',
        accent: '#3b82f6',
        accentLight: 'rgba(59,130,246,0.1)',
        accentGlow: 'rgba(59,130,246,0.25)',
        gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
        description: 'Safety threat or crime? A patrol car will be sent to your GPS location immediately.',
        responseTime: '3–7 min avg',
    },
    {
        id: 'fire',
        label: 'Fire Brigade',
        emoji: '🚒',
        number: '101',
        accent: '#f97316',
        accentLight: 'rgba(249,115,22,0.1)',
        accentGlow: 'rgba(249,115,22,0.25)',
        gradient: 'linear-gradient(135deg, #f97316, #fb923c)',
        description: 'Fire or hazard? A fire engine will be routed to you with live distance & ETA.',
        responseTime: '5–10 min avg',
    },
];

/* ═══════════════════════════════════════════════
   HAVERSINE
   ═══════════════════════════════════════════════ */
const haversineKm = (a, b) => {
    const R = 6371;
    const dLat = ((b[0] - a[0]) * Math.PI) / 180;
    const dLng = ((b[1] - a[1]) * Math.PI) / 180;
    const sa = Math.sin(dLat / 2) ** 2 + Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(sa), Math.sqrt(1 - sa));
};

/* ═══════════════════════════════════════════════
   OSRM ROUTE FETCHER
   ═══════════════════════════════════════════════ */
async function fetchRoute(from, to) {
    try {
        const url = `${OSRM}/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (data.code === 'Ok' && data.routes?.length > 0) {
            const route = data.routes[0];
            return {
                distM: Math.round(route.distance),
                durationMin: Math.max(1, Math.round(route.duration / 60)),
                path: route.geometry.coordinates.map(c => [c[1], c[0]]),
            };
        }
    } catch { /* fallback */ }
    return null;
}

/* ═══════════════════════════════════════════════
   MAP HELPER
   ═══════════════════════════════════════════════ */
function FlyTo({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        if (center) map.flyTo(center, zoom || map.getZoom(), { duration: 1.2 });
    }, [center, zoom, map]);
    return null;
}

/* ═══════════════════════════════════════════════
   ICONS
   ═══════════════════════════════════════════════ */
const userIcon = L.divIcon({
    className: '',
    html: `<div style="width:18px;height:18px;background:#10B981;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 6px rgba(16,185,129,.3), 0 2px 8px rgba(0,0,0,.3)"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
});

const makeVehicleIcon = (emoji) => L.divIcon({
    className: 'sos-vehicle-marker',
    html: `<div style="font-size:32px;line-height:1;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))">${emoji}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
});

/* ═══════════════════════════════════════════════
   GENERATE RANDOM START POINT (nearby)
   ═══════════════════════════════════════════════ */
function randomNearby(center, radiusKm = 4) {
    const r = radiusKm / 111;
    const angle = Math.random() * 2 * Math.PI;
    const dist = (Math.random() * 0.7 + 0.3) * r;
    return [
        center[0] + dist * Math.cos(angle),
        center[1] + dist * Math.sin(angle) / Math.cos((center[0] * Math.PI) / 180),
    ];
}


/* ═══════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
   ═══════════════════════════════════════════════════════ */
export default function EmergencySOSPage() {
    const [phase, setPhase] = useState('idle'); // 'idle' | 'select' | 'dispatching' | 'tracking'
    const [selectedService, setSelectedService] = useState(null);
    const [userPos, setUserPos] = useState(null);
    const [vehiclePos, setVehiclePos] = useState(null);
    const [routePath, setRoutePath] = useState(null);
    const [routeInfo, setRouteInfo] = useState(null);
    const [waypointIdx, setWaypointIdx] = useState(0);
    const [dispatchCountdown, setDispatchCountdown] = useState(3);
    const animFrameRef = useRef(null);
    const lastTickRef = useRef(0);

    /* Get user location */
    useEffect(() => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            (p) => setUserPos([p.coords.latitude, p.coords.longitude]),
            () => setUserPos(DELHI_CENTER),
            { enableHighAccuracy: true, timeout: 6000 }
        );
    }, []);

    /* ─── Dispatch handler ─── */
    const handleDispatch = useCallback((service) => {
        setSelectedService(service);
        setPhase('dispatching');
        setDispatchCountdown(3);

        const pos = userPos || DELHI_CENTER;

        // Countdown then fetch route
        let count = 3;
        const interval = setInterval(() => {
            count -= 1;
            setDispatchCountdown(count);
            if (count <= 0) {
                clearInterval(interval);
                // Generate start & fetch route
                const start = randomNearby(pos, 5);
                setVehiclePos(start);

                fetchRoute(start, pos).then((route) => {
                    if (route) {
                        setRoutePath(route.path);
                        setRouteInfo({ distM: route.distM, durationMin: route.durationMin });
                        setVehiclePos(route.path[0]);
                        setWaypointIdx(0);
                    } else {
                        // Fallback straight-line
                        const dist = haversineKm(start, pos);
                        setRoutePath([start, pos]);
                        setRouteInfo({ distM: Math.round(dist * 1000), durationMin: Math.max(1, Math.round((dist / 40) * 60)) });
                        setWaypointIdx(0);
                    }
                    setPhase('tracking');
                });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [userPos]);

    /* ─── Animate vehicle along route ─── */
    useEffect(() => {
        if (phase !== 'tracking' || !routePath || routePath.length < 2) return;

        const SPEED = 0.00025; // degrees per tick (~28 m)
        let idx = waypointIdx;
        let currentPos = routePath[idx] ? [...routePath[idx]] : [...routePath[0]];

        const tick = () => {
            if (idx >= routePath.length - 1) return; // arrived

            const target = routePath[idx + 1];
            const dx = target[0] - currentPos[0];
            const dy = target[1] - currentPos[1];
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < SPEED) {
                idx += 1;
                currentPos = [...routePath[idx]];
                setWaypointIdx(idx);
            } else {
                currentPos[0] += (dx / dist) * SPEED;
                currentPos[1] += (dy / dist) * SPEED;
            }

            setVehiclePos([...currentPos]);

            // Update remaining distance/ETA
            if (userPos || true) {
                const destination = userPos || DELHI_CENTER;
                const remaining = haversineKm(currentPos, destination);
                setRouteInfo(prev => ({
                    ...prev,
                    distM: Math.round(remaining * 1000),
                    durationMin: Math.max(0, Math.round((remaining / 40) * 60)),
                }));
            }

            animFrameRef.current = setTimeout(tick, 120);
        };

        animFrameRef.current = setTimeout(tick, 500);
        return () => clearTimeout(animFrameRef.current);
    }, [phase, routePath]);

    /* ─── Cancel ─── */
    const handleCancel = () => {
        clearTimeout(animFrameRef.current);
        setPhase('select');
        setSelectedService(null);
        setRoutePath(null);
        setRouteInfo(null);
        setVehiclePos(null);
        setWaypointIdx(0);
    };

    const destination = userPos || DELHI_CENTER;
    const progress = routePath ? Math.min(100, Math.round((waypointIdx / Math.max(routePath.length - 1, 1)) * 100)) : 0;
    const arrived = progress >= 98;

    return (
        <PageTransition>
            <AnimatePresence mode="wait">
                {/* ══════ INITIAL PHASE: BIG SOS BUTTON ══════ */}
                {phase === 'idle' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        style={{
                            minHeight: '100vh',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'column',
                            paddingTop: '5rem',
                            background: 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.05) 0%, #fff 70%)',
                            textAlign: 'center'
                        }}
                    >
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                            UrbanSaarthi <span style={{ color: '#ef4444' }}>Emergency Tracker</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '36rem', marginBottom: '4rem', fontWeight: 500, lineHeight: 1.6 }}>
                            Tap the button below to instantly request emergency civic services to your exact GPS location.
                        </p>

                        <div style={{ position: 'relative', width: '20rem', height: '20rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {[0, 1, 2].map(i => (
                                <div key={i} style={{
                                    position: 'absolute', inset: 0, borderRadius: '50%',
                                    background: 'rgba(239,68,68,0.2)',
                                    animation: `sos-dispatch 2.5s ease-out ${i * 0.8}s infinite`,
                                }} />
                            ))}
                            <button
                                onClick={() => setPhase('select')}
                                style={{
                                    position: 'relative',
                                    zIndex: 10,
                                    width: '14rem', height: '14rem', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                    color: '#fff', fontSize: '3rem', fontWeight: 900,
                                    border: '12px solid rgba(255,255,255,0.8)',
                                    cursor: 'pointer',
                                    boxShadow: '0 20px 50px rgba(239, 68, 68, 0.5), inset 0 4px 12px rgba(255,255,255,0.4)',
                                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                    transition: 'transform 0.2s',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}
                            >
                                <AlertTriangle style={{ width: '4rem', height: '4rem' }} strokeWidth={2.5} />
                                SOS
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* ══════ PHASE 1: SERVICE SELECTION ══════ */}
                {phase === 'select' && (
                    <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                        {/* Hero */}
                        <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #fef2f2 0%, #fff 40%, #fef2f2 100%)' }}>
                            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
                                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', borderRadius: '9999px', background: '#fff', boxShadow: '0 2px 12px rgba(239,68,68,0.12)', marginBottom: '2rem' }}>
                                        <span style={{ position: 'relative', display: 'flex', width: '10px', height: '10px' }}>
                                            <span className="sos-ping" style={{ position: 'absolute', display: 'inline-flex', width: '100%', height: '100%', borderRadius: '50%', background: '#ef4444', opacity: 0.75 }}></span>
                                            <span style={{ position: 'relative', display: 'inline-flex', width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444' }}></span>
                                        </span>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#991b1b', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                            Emergency Response System
                                        </span>
                                    </div>

                                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                                        Emergency{' '}
                                        <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #ef4444, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SOS</span>
                                    </h1>
                                    <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                                        Tap a service below to dispatch emergency help to your GPS location with live tracking, real-time ETA, and road-level routing.
                                    </p>
                                </motion.div>
                            </div>
                        </section>

                        {/* Service Cards */}
                        <section style={{ paddingBottom: '6rem' }}>
                            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                                <div className="sos-grid">
                                    {SERVICES.map((s, i) => (
                                        <motion.div
                                            key={s.id}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.12, duration: 0.6 }}
                                        >
                                            <div
                                                className="sos-card"
                                                style={{
                                                    borderRadius: '1.5rem',
                                                    background: '#fff',
                                                    border: `1px solid ${s.accent}20`,
                                                    overflow: 'hidden',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s',
                                                    position: 'relative',
                                                }}
                                                onClick={() => handleDispatch(s)}
                                            >
                                                {/* Top accent strip */}
                                                <div style={{ height: '4px', background: s.gradient }} />

                                                <div style={{ padding: '2.5rem 2rem' }}>
                                                    {/* Icon */}
                                                    <div style={{
                                                        width: '5rem', height: '5rem', borderRadius: '1.25rem',
                                                        background: s.accentLight, display: 'flex', alignItems: 'center',
                                                        justifyContent: 'center', fontSize: '2.5rem', marginBottom: '1.5rem',
                                                        boxShadow: `0 8px 24px ${s.accentGlow}`,
                                                    }}>
                                                        {s.emoji}
                                                    </div>

                                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.75rem' }}>
                                                        {s.label}
                                                    </h3>
                                                    <p style={{ fontSize: '0.9375rem', color: '#64748b', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                                                        {s.description}
                                                    </p>

                                                    {/* Meta row */}
                                                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                                            <Phone style={{ width: '0.875rem', height: '0.875rem', color: s.accent }} />
                                                            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: s.accent }}>{s.number}</span>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                                            <Clock style={{ width: '0.875rem', height: '0.875rem', color: '#94a3b8' }} />
                                                            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#94a3b8' }}>{s.responseTime}</span>
                                                        </div>
                                                    </div>

                                                    {/* SOS Button */}
                                                    <button
                                                        style={{
                                                            width: '100%', padding: '1rem', borderRadius: '1rem',
                                                            background: s.gradient, color: '#fff', fontWeight: 800,
                                                            fontSize: '1rem', border: 'none', cursor: 'pointer',
                                                            boxShadow: `0 8px 24px ${s.accentGlow}`,
                                                            transition: 'all 0.3s', display: 'flex',
                                                            alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                                            letterSpacing: '0.05em', textTransform: 'uppercase',
                                                        }}
                                                        className="sos-button"
                                                    >
                                                        <AlertTriangle style={{ width: '1.125rem', height: '1.125rem' }} />
                                                        Send SOS
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Safety note */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 }}
                                    style={{ textAlign: 'center', marginTop: '3rem' }}
                                >
                                    <div style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                                        padding: '1rem 2rem', borderRadius: '1rem',
                                        background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)',
                                    }}>
                                        <Shield style={{ width: '1.25rem', height: '1.25rem', color: '#10B981' }} />
                                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#475569' }}>
                                            Your GPS location is shared only with emergency responders
                                        </span>
                                    </div>
                                </motion.div>
                            </div>
                        </section>
                    </motion.div>
                )}

                {/* ══════ PHASE 2: DISPATCHING ANIMATION ══════ */}
                {phase === 'dispatching' && selectedService && (
                    <motion.div
                        key="dispatching"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexDirection: 'column', gap: '2rem', paddingTop: '5rem',
                            background: `radial-gradient(ellipse at center, ${selectedService.accentLight} 0%, #fff 70%)`,
                        }}
                    >
                        {/* Pulsing rings */}
                        <div style={{ position: 'relative', width: '12rem', height: '12rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {[0, 1, 2].map(i => (
                                <div key={i} style={{
                                    position: 'absolute', inset: 0, borderRadius: '50%',
                                    border: `2px solid ${selectedService.accent}`,
                                    opacity: 0.3,
                                    animation: `sos-dispatch 2s ease-out ${i * 0.6}s infinite`,
                                }} />
                            ))}
                            <div style={{
                                width: '6rem', height: '6rem', borderRadius: '50%',
                                background: selectedService.gradient,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '3rem', boxShadow: `0 12px 40px ${selectedService.accentGlow}`,
                            }}>
                                {selectedService.emoji}
                            </div>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>
                                Dispatching {selectedService.label}…
                            </h2>
                            <p style={{ fontSize: '1rem', color: '#64748b', fontWeight: 500 }}>
                                Locating nearest unit & computing route
                            </p>
                        </div>

                        {/* Countdown */}
                        <div style={{
                            width: '4rem', height: '4rem', borderRadius: '50%',
                            background: selectedService.gradient,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontSize: '1.5rem', fontWeight: 900,
                            boxShadow: `0 8px 24px ${selectedService.accentGlow}`,
                        }}>
                            {dispatchCountdown}
                        </div>
                    </motion.div>
                )}

                {/* ══════ PHASE 3: LIVE TRACKING ══════ */}
                {phase === 'tracking' && selectedService && (
                    <motion.div
                        key="tracking"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ paddingTop: '5.5rem', paddingBottom: '1rem' }}
                    >
                        <div style={{ maxWidth: '90rem', margin: '0 auto', padding: '0 1rem' }}>
                            {/* Header bar */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <button onClick={handleCancel} style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', color: '#64748b',
                                    }}>
                                        <ArrowLeft style={{ width: '1.25rem', height: '1.25rem' }} />
                                    </button>
                                    <div style={{
                                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                                        padding: '0.375rem 1rem', borderRadius: '9999px',
                                        background: selectedService.accentLight,
                                    }}>
                                        <span style={{ fontSize: '1.125rem' }}>{selectedService.emoji}</span>
                                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: selectedService.accent }}>
                                            {selectedService.label} En Route
                                        </span>
                                    </div>
                                </div>
                                {arrived && (
                                    <div style={{
                                        padding: '0.375rem 1rem', borderRadius: '9999px',
                                        background: 'rgba(16,185,129,0.1)', color: '#10B981',
                                        fontSize: '0.8125rem', fontWeight: 800,
                                    }}>
                                        ✅ Arrived!
                                    </div>
                                )}
                            </div>

                            <div className="sos-tracking-layout">
                                {/* Map */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.7 }}
                                    className="sos-map-container"
                                    style={{
                                        position: 'relative', borderRadius: '1.25rem', overflow: 'hidden',
                                        border: '1px solid #e2e8f0', boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
                                        height: '72vh', minHeight: '450px',
                                    }}
                                >
                                    <MapContainer center={destination} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
                                        <TileLayer
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        />
                                        <FlyTo center={destination} zoom={14} />

                                        {/* User marker */}
                                        <Marker position={destination} icon={userIcon}>
                                            <Popup><div style={{ fontFamily: 'Sora,sans-serif' }}><b>📍 Your Location</b></div></Popup>
                                        </Marker>
                                        <Circle center={destination} radius={500} pathOptions={{ color: selectedService.accent, fillColor: selectedService.accent, fillOpacity: 0.06, weight: 1 }} />

                                        {/* Vehicle marker */}
                                        {vehiclePos && (
                                            <Marker position={vehiclePos} icon={makeVehicleIcon(selectedService.emoji)}>
                                                <Popup>
                                                    <div style={{ fontFamily: 'Sora,sans-serif', minWidth: '160px' }}>
                                                        <p style={{ fontWeight: 800, fontSize: '0.9375rem', margin: '0 0 4px' }}>{selectedService.emoji} {selectedService.label}</p>
                                                        <p style={{ color: '#475569', fontSize: '0.8125rem', margin: 0 }}>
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
                                                pathOptions={{ color: selectedService.accent, weight: 5, opacity: 0.9 }}
                                            />
                                        )}
                                        {routePath && (
                                            <Polyline
                                                positions={routePath.slice(Math.max(0, waypointIdx))}
                                                pathOptions={{ color: '#94a3b8', weight: 4, dashArray: '8 8', opacity: 0.5 }}
                                            />
                                        )}
                                    </MapContainer>

                                    {/* Map overlay badge */}
                                    <div style={{
                                        position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 1000,
                                        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
                                        borderRadius: '0.625rem', padding: '0.375rem 0.75rem',
                                        display: 'flex', alignItems: 'center', gap: '0.5rem',
                                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)', border: '1px solid rgba(0,0,0,0.06)',
                                    }}>
                                        <span style={{
                                            width: '8px', height: '8px', borderRadius: '50%',
                                            background: selectedService.accent,
                                            boxShadow: `0 0 0 3px ${selectedService.accentGlow}`,
                                            display: 'inline-block',
                                            animation: 'blink 1.5s infinite',
                                        }} />
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1e293b' }}>
                                            🚨 Live Tracking · OSRM Routing
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Info Panel */}
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                    style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                                >
                                    {/* Status card */}
                                    <div style={{
                                        borderRadius: '1rem', padding: '1.5rem',
                                        background: selectedService.gradient, color: '#fff',
                                        boxShadow: `0 8px 24px ${selectedService.accentGlow}`,
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                            <span style={{ fontSize: '1.5rem' }}>{selectedService.emoji}</span>
                                            <div>
                                                <span style={{ fontSize: '1rem', fontWeight: 800 }}>{selectedService.label}</span>
                                                <p style={{ fontSize: '0.6875rem', opacity: 0.8, margin: 0 }}>
                                                    {arrived ? 'Has arrived at your location!' : 'En route to your location'}
                                                </p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                                            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.75rem', padding: '0.75rem', textAlign: 'center' }}>
                                                <MapPin style={{ width: '1rem', height: '1rem', margin: '0 auto 0.25rem', opacity: 0.8 }} />
                                                <p style={{ fontSize: '1.25rem', fontWeight: 900, margin: 0 }}>
                                                    {routeInfo?.distM ?? '—'}<span style={{ fontSize: '0.625rem', opacity: 0.7 }}> m</span>
                                                </p>
                                                <p style={{ fontSize: '0.5625rem', opacity: 0.7, fontWeight: 600, margin: 0 }}>Distance</p>
                                            </div>
                                            <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '0.75rem', padding: '0.75rem', textAlign: 'center' }}>
                                                <Clock style={{ width: '1rem', height: '1rem', margin: '0 auto 0.25rem', opacity: 0.8 }} />
                                                <p style={{ fontSize: '1.25rem', fontWeight: 900, margin: 0 }}>
                                                    {routeInfo?.durationMin ?? '—'}<span style={{ fontSize: '0.625rem', opacity: 0.7 }}> min</span>
                                                </p>
                                                <p style={{ fontSize: '0.5625rem', opacity: 0.7, fontWeight: 600, margin: 0 }}>ETA</p>
                                            </div>
                                        </div>

                                        {/* Progress bar */}
                                        <div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.625rem', fontWeight: 700, opacity: 0.9, marginBottom: '0.375rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                <span>Route Progress</span>
                                                <span>{progress}%</span>
                                            </div>
                                            <div style={{ height: '4px', background: 'rgba(255,255,255,0.25)', borderRadius: '2px', overflow: 'hidden' }}>
                                                <div style={{
                                                    width: `${progress}%`, height: '100%', background: '#fff',
                                                    transition: 'width 0.5s linear', borderRadius: '2px',
                                                }} />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Helpline info */}
                                    <div className="glass-card" style={{ borderRadius: '1rem', padding: '1.25rem' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem', display: 'block' }}>
                                            Emergency Helpline
                                        </span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                            <div style={{
                                                width: '3rem', height: '3rem', borderRadius: '0.75rem',
                                                background: selectedService.accentLight,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '1.5rem',
                                            }}>
                                                {selectedService.emoji}
                                            </div>
                                            <div>
                                                <p style={{ fontSize: '1.125rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>{selectedService.number}</p>
                                                <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>{selectedService.label} Helpline</p>
                                            </div>
                                        </div>
                                        <a
                                            href={`tel:${selectedService.number}`}
                                            style={{
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                                width: '100%', padding: '0.75rem', borderRadius: '0.75rem',
                                                background: selectedService.gradient, color: '#fff',
                                                fontWeight: 700, fontSize: '0.875rem', textDecoration: 'none',
                                                boxShadow: `0 4px 16px ${selectedService.accentGlow}`,
                                                transition: 'all 0.3s',
                                            }}
                                            className="sos-button"
                                        >
                                            <Phone style={{ width: '1rem', height: '1rem' }} />
                                            Call {selectedService.number}
                                        </a>
                                    </div>

                                    {/* Cancel button */}
                                    <button
                                        onClick={handleCancel}
                                        style={{
                                            width: '100%', padding: '0.875rem', borderRadius: '0.875rem',
                                            background: '#fff', border: '1px solid #e2e8f0',
                                            color: '#64748b', fontWeight: 700, fontSize: '0.875rem',
                                            cursor: 'pointer', transition: 'all 0.3s',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                        }}
                                        className="sos-cancel-btn"
                                    >
                                        <X style={{ width: '1rem', height: '1rem' }} />
                                        Cancel & Go Back
                                    </button>

                                    {/* Safety tips */}
                                    <div style={{
                                        borderRadius: '0.875rem', background: '#0f172a', border: '1px solid #1e293b',
                                        padding: '1rem', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
                                    }}>
                                        <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#34D399', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                                            🛡️ Safety Tips
                                        </p>
                                        <ul style={{ fontSize: '0.75rem', color: '#e2e8f0', lineHeight: 1.8, paddingLeft: '1rem', margin: 0 }}>
                                            <li>Stay calm and remain at your current location</li>
                                            <li>Keep your phone charged and accessible</li>
                                            <li>If safe, move to an open area for easier access</li>
                                            <li>Share your live location with a trusted contact</li>
                                        </ul>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* STYLES */}
            <style>{`
                @keyframes sos-dispatch {
                    0% { transform: scale(1); opacity: 0.4; }
                    100% { transform: scale(2.5); opacity: 0; }
                }
                @keyframes sos-ping {
                    75%, 100% { transform: scale(2); opacity: 0; }
                }
                .sos-ping {
                    animation: sos-ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                .sos-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 24px 60px rgba(0,0,0,0.08);
                }
                .sos-button:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.1);
                }
                .sos-cancel-btn:hover {
                    background: #f8fafc !important;
                    border-color: #cbd5e1 !important;
                    color: #334155 !important;
                }
                .sos-vehicle-marker {
                    transition: transform 0.12s linear !important;
                }
                .leaflet-container { font-family: 'Sora', sans-serif; }
                .leaflet-popup-content-wrapper { border-radius: 0.75rem !important; box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important; }
                .leaflet-popup-tip { box-shadow: none !important; }
            `}</style>
        </PageTransition>
    );
}
