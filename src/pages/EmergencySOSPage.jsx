import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { db } from '../firebase';
import { ref, push } from 'firebase/database';

// Utilities & Constants
import { 
    DELHI_CENTER, 
    haversineKm, 
    fetchRoute, 
    randomNearby 
} from '../utils/sosUtils';

// Sub-components
import SOSIdle from '../components/SOS/SOSIdle';
import SOSServiceSelection from '../components/SOS/SOSServiceSelection';
import SOSDispatching from '../components/SOS/SOSDispatching';
import SOSTracking from '../components/SOS/SOSTracking';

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

    /* Get user location */
    useEffect(() => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            (p) => setUserPos([p.coords.latitude, p.coords.longitude]),
            () => setUserPos(DELHI_CENTER),
            { enableHighAccuracy: true, timeout: 6000 }
        );
    }, []);

    /* Dispatch handler */
    const handleDispatch = useCallback((service) => {
        setSelectedService(service);
        setPhase('dispatching');
        setDispatchCountdown(3);

        const pos = userPos || DELHI_CENTER;

        let count = 3;
        const interval = setInterval(() => {
            count -= 1;
            setDispatchCountdown(count);
            if (count <= 0) {
                clearInterval(interval);
                // Start dispatch simulation
                const start = randomNearby(pos, 5);
                setVehiclePos(start);

                fetchRoute(start, pos).then((route) => {
                    if (route) {
                        setRoutePath(route.path);
                        setRouteInfo({ distM: route.distM, durationMin: route.durationMin });
                        setVehiclePos(route.path[0]);
                        setWaypointIdx(0);
                    } else {
                        // Fallback straight-line routing
                        const dist = haversineKm(start, pos);
                        setRoutePath([start, pos]);
                        setRouteInfo({ distM: Math.round(dist * 1000), durationMin: Math.max(1, Math.round((dist / 40) * 60)) });
                        setWaypointIdx(0);
                    }
                    
                    // Log to Firebase
                    try {
                        push(ref(db, 'sos_alerts'), {
                            service_requested: service.id,
                            service_label: service.label,
                            location: { lat: pos[0], lng: pos[1] },
                            status: 'dispatched',
                            timestamp: Date.now()
                        });
                    } catch (err) {
                        console.error('Failed to log SOS alert:', err);
                    }

                    setPhase('tracking');
                });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [userPos]);

    /* Animate vehicle along route */
    useEffect(() => {
        if (phase !== 'tracking' || !routePath || routePath.length < 2) return;

        const TICK_INTERVAL = 120; // ms
        const SPEED = 0.0003; // degrees per tick (~33 m)
        let idx = waypointIdx;
        let currentPos = routePath[idx] ? [...routePath[idx]] : [...routePath[0]];

        const tick = () => {
            if (idx >= routePath.length - 1) return;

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
            const destination = userPos || DELHI_CENTER;
            const remaining = haversineKm(currentPos, destination);
            setRouteInfo(prev => ({
                ...prev,
                distM: Math.round(remaining * 1000),
                durationMin: Math.max(0, Math.round((remaining / 40) * 60)),
            }));

            animFrameRef.current = setTimeout(tick, TICK_INTERVAL);
        };

        animFrameRef.current = setTimeout(tick, 500);
        return () => clearTimeout(animFrameRef.current);
    }, [phase, routePath, userPos, waypointIdx]);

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
                {phase === 'idle' && (
                    <SOSIdle onStart={() => setPhase('select')} />
                )}

                {phase === 'select' && (
                    <SOSServiceSelection onDispatch={handleDispatch} />
                )}

                {phase === 'dispatching' && (
                    <SOSDispatching 
                        selectedService={selectedService} 
                        countdown={dispatchCountdown} 
                    />
                )}

                {phase === 'tracking' && selectedService && (
                    <SOSTracking 
                        selectedService={selectedService}
                        onCancel={handleCancel}
                        destination={destination}
                        vehiclePos={vehiclePos}
                        routePath={routePath}
                        waypointIdx={waypointIdx}
                        routeInfo={routeInfo}
                        progress={progress}
                        arrived={arrived}
                    />
                )}
            </AnimatePresence>
        </PageTransition>
    );
}
