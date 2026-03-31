import { motion } from 'framer-motion';
import { Smartphone, MapPin, Route, Truck, MessageSquare, Search, Stethoscope } from 'lucide-react';

const capabilities = [
    {
        icon: MapPin,
        title: 'Live GPS Tracking',
        desc: 'Real-time vehicle location with distance & ETA from your GPS position',
        gradient: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 50%, #d97706 100%)',
        shadow: 'rgba(245,158,11,0.25)',
    },
    {
        icon: Route,
        title: 'OSRM Road Routing',
        desc: 'Actual road-based distance & turn-by-turn directions, not straight lines',
        gradient: 'linear-gradient(135deg, #c4b5fd 0%, #8b5cf6 50%, #6d28d9 100%)',
        shadow: 'rgba(139,92,246,0.25)',
    },
    {
        icon: Truck,
        title: 'Driver Portal',
        desc: 'Dedicated login for drivers to broadcast GPS location in real-time',
        gradient: 'linear-gradient(135deg, #6ee7b7 0%, #10b981 50%, #059669 100%)',
        shadow: 'rgba(16,185,129,0.25)',
    },
    {
        icon: MessageSquare,
        title: 'AI Complaint Registration',
        desc: 'Register complaints effortlessly by simply providing a description to the AI agent.',
        gradient: 'linear-gradient(135deg, #f472b6 0%, #ec4899 50%, #db2777 100%)',
        shadow: 'rgba(236,72,153,0.25)',
    },
    {
        icon: Search,
        title: 'Searchable Notifications',
        desc: 'Citizens can easily search through regional broadcasts and official government notices.',
        gradient: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 50%, #0284c7 100%)',
        shadow: 'rgba(14,165,233,0.25)',
    },
    {
        icon: Stethoscope,
        title: 'AI Hospital Supervision',
        desc: 'Book appointments & track doctor availability across both private and government hospitals.',
        gradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 50%, #ea580c 100%)',
        shadow: 'rgba(249,115,22,0.25)',
    },
];

export default function PlatformCapabilities() {
    return (
        <section style={{ padding: '4rem 0 5rem', textAlign: 'center' }}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
                        fontWeight: 300,
                        color: '#1e293b',
                        marginBottom: '0.5rem',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.3,
                    }}
                >
                    What's actually{' '}
                    <span style={{ fontWeight: 700 }}>working today</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    style={{ color: '#64748b', fontSize: '1rem', marginBottom: '3rem' }}
                >
                    Every feature listed here is live and functional — no mockups.
                </motion.p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1.25rem',
                    maxWidth: '56rem',
                    margin: '0 auto',
                }}>
                    {capabilities.map((cap, i) => (
                        <motion.div
                            key={cap.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="cap-card"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                padding: '1.25rem 1.5rem',
                                background: 'rgba(255,255,255,0.8)',
                                borderRadius: '1rem',
                                border: '1px solid rgba(0,0,0,0.05)',
                                textAlign: 'left',
                                cursor: 'default',
                                transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
                            }}
                        >
                            <div style={{
                                flexShrink: 0,
                                width: '52px',
                                height: '52px',
                                borderRadius: '0.875rem',
                                background: cap.gradient,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: `0 6px 20px ${cap.shadow}`,
                            }}>
                                <cap.icon style={{ width: '1.375rem', height: '1.375rem', color: '#fff', strokeWidth: 2 }} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: '#1e293b', marginBottom: '0.2rem' }}>
                                    {cap.title}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.5 }}>
                                    {cap.desc}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .cap-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 40px rgba(0,0,0,0.08);
                    border-color: rgba(0,0,0,0.08) !important;
                }
            `}</style>
        </section>
    );
}
