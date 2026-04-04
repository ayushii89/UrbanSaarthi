import L from 'leaflet';

export const OSRM = 'https://router.project-osrm.org/route/v1/driving';
export const DELHI_CENTER = [28.6139, 77.2090];

export const SERVICES = [
    {
        id: 'ambulance',
        label: 'Ambulance',
        emoji: '🚑',
        number: '102',
        accent: '#ef4444',
        accentLight: 'rgba(239,68,68,0.1)',
        accentGlow: 'rgba(239,68,68,0.25)',
        gradient: 'from-red-500 to-red-400',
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
        gradient: 'from-blue-500 to-blue-400',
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
        gradient: 'from-orange-500 to-orange-400',
        description: 'Fire or hazard? A fire engine will be routed to you with live distance & ETA.',
        responseTime: '5–10 min avg',
    },
];

export const haversineKm = (a, b) => {
    const R = 6371;
    const dLat = ((b[0] - a[0]) * Math.PI) / 180;
    const dLng = ((b[1] - a[1]) * Math.PI) / 180;
    const sa = Math.sin(dLat / 2) ** 2 + Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(sa), Math.sqrt(1 - sa));
};

export async function fetchRoute(from, to) {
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

export const userIcon = L.divIcon({
    className: '',
    html: `<div style="width:18px;height:18px;background:#10B981;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 6px rgba(16,185,129,.3), 0 2px 8px rgba(0,0,0,.3)"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
});

export const makeVehicleIcon = (emoji) => L.divIcon({
    className: 'sos-vehicle-marker',
    html: `<div style="font-size:32px;line-height:1;filter:drop-shadow(0 3px 8px rgba(0,0,0,.35))">${emoji}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
});

export function randomNearby(center, radiusKm = 4) {
    const r = radiusKm / 111;
    const angle = Math.random() * 2 * Math.PI;
    const dist = (Math.random() * 0.7 + 0.3) * r;
    return [
        center[0] + dist * Math.cos(angle),
        center[1] + dist * Math.sin(angle) / Math.cos((center[0] * Math.PI) / 180),
    ];
}
