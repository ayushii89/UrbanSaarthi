import { motion } from 'framer-motion';
import { MapPin, Camera, Bot, Truck, Route, Bell } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const features = [
    {
        icon: Truck,
        emoji: '🚛',
        title: 'Live Truck Tracker',
        desc: 'Real-time GPS tracking of garbage collection trucks across Delhi wards.',
        details: 'Uses the browser Geolocation API and Leaflet maps to show truck positions on actual Delhi roads. Each truck follows ward-level collection routes with live distance and ETA calculated from your location via haversine formula.',
        tags: ['Live', 'GPS'],
        status: 'Active',
        statusColor: '#10B981',
    },
    {
        icon: Route,
        emoji: '🗺️',
        title: 'Ward Collection Routes',
        desc: 'Mapped garbage collection paths across 6 Delhi municipal wards.',
        details: 'Routes cover South Delhi (Saket → Vasant Kunj), Central Delhi (CP → Karol Bagh), East Delhi (Laxmi Nagar → Mayur Vihar), Old Delhi (Chandni Chowk → Kashmere Gate), West Delhi (Janakpuri → Rajouri Garden), and North Delhi (Model Town → Civil Lines).',
        tags: ['Mapped'],
        status: 'Active',
        statusColor: '#10B981',
    },
    {
        icon: MapPin,
        emoji: '📍',
        title: 'Distance & ETA',
        desc: 'Real distance and arrival time from your GPS location to each truck.',
        details: 'Distance computed using the haversine formula from your browser\'s GPS coordinates. ETA estimated using average Delhi traffic speed (~15 km/h). Updates in real-time as trucks move along their routes.',
        tags: ['Real-time'],
        status: 'Active',
        statusColor: '#10B981',
    },
    {
        icon: Camera,
        emoji: '📷',
        title: 'Civic Issue Reporting (AI)',
        desc: 'Snap a photo of a civic issue — AI classifies and routes it to the right department.',
        details: 'Planned feature powered by a computer vision model trained to identify categories like potholes, illegal dumping, broken streetlights, and overflowing bins. Auto geo-tags and routes to the responsible municipal department.',
        tags: ['AI', 'Planned'],
        status: 'Planned',
        statusColor: '#f59e0b',
    },
    {
        icon: Bot,
        emoji: '🤖',
        title: 'Saathi AI Assistant',
        desc: 'Multilingual chatbot for civic queries, complaint filing, and scheme guidance.',
        details: 'Planned conversational AI assistant supporting 12+ Indian languages. Will handle complaint filing, track resolutions, provide personalized civic guidance, and connect citizens with government schemes.',
        tags: ['AI', 'Planned'],
        status: 'Planned',
        statusColor: '#f59e0b',
    },
    {
        icon: Bell,
        emoji: '📢',
        title: 'Collection Notifications',
        desc: 'Get notified when a garbage truck is approaching your locality.',
        details: 'Planned push notification system that alerts you when the nearest garbage truck enters your ward or is within a configurable radius of your location.',
        tags: ['Planned'],
        status: 'Planned',
        statusColor: '#f59e0b',
    },
];

const tagColors = {
    'Live': { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
    'GPS': { bg: '#f0fdf4', color: '#10B981', border: '#a7f3d0' },
    'Real-time': { bg: '#f0f9ff', color: '#0284c7', border: '#bae6fd' },
    'Mapped': { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe' },
    'AI': { bg: '#faf5ff', color: '#7c3aed', border: '#ddd6fe' },
    'Planned': { bg: '#fffbeb', color: '#d97706', border: '#fde68a' },
};

export default function FeaturesPage() {
    return (
        <PageTransition>
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                            Platform Features
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            What UrbanSaarthi{' '}
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Does</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            Active features use real data. Planned features are on the roadmap.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section style={{ paddingBottom: '6rem' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {features.map((f, i) => (
                            <motion.div key={f.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.06, duration: 0.5 }}
                                style={{ borderRadius: '1.25rem', background: '#fff', border: '1px solid #e2e8f0', overflow: 'hidden', transition: 'all 0.3s', cursor: 'default' }} className="feature-card"
                            >
                                <div className="feature-card-inner" style={{ padding: '2rem 2.5rem' }}>
                                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                                            <div style={{ width: '4rem', height: '4rem', borderRadius: '1rem', background: `${f.statusColor}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                                {f.emoji}
                                            </div>
                                            <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.125rem 0.5rem', borderRadius: '9999px', background: `${f.statusColor}15`, color: f.statusColor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                                {f.status}
                                            </span>
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '0.625rem' }}>
                                                {f.tags.map(tag => (
                                                    <span key={tag} style={{ fontSize: '0.6875rem', fontWeight: 700, padding: '0.1875rem 0.625rem', borderRadius: '9999px', border: `1px solid ${tagColors[tag]?.border || '#e2e8f0'}`, background: tagColors[tag]?.bg || '#f8fafc', color: tagColors[tag]?.color || '#64748b' }}>
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                            <h3 style={{ fontSize: '1.375rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.5rem' }}>{f.title}</h3>
                                            <p style={{ fontSize: '1rem', color: '#475569', lineHeight: 1.7, fontWeight: 500, marginBottom: '0.375rem' }}>{f.desc}</p>
                                            <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.7 }}>{f.details}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
                .feature-card:hover { transform: translateY(-4px); box-shadow: 0 20px 50px rgba(0,0,0,0.06); border-color: rgba(16, 185, 129, 0.3); }
            `}</style>
        </PageTransition>
    );
}
