import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Tag, X } from 'lucide-react';

const updates = [
    {
        tag: 'LAUNCH',
        tagColor: '#10B981',
        title: 'Real-Time GPS Tracking Goes Live',
        desc: 'Garbage trucks across 6 Delhi wards are now trackable on a live map with road routing, distance, and ETA.',
        details: 'This initial rollout covers 6 major wards in Delhi. By utilizing open-source routing machine (OSRM) and Firebase Realtime Database, we provide citizens with exact ETAs. Future updates will expand this coverage to all 250 wards.',
    },
    {
        tag: 'FEATURE',
        tagColor: '#3b82f6',
        title: 'OSRM Road Routing Integration',
        desc: 'Replaced straight-line distance with actual road-based routes, turn-by-turn directions, and accurate ETAs using OSRM.',
        details: 'Previously, distances between users and trucks were calculated using the Haversine formula (straight-line). Now, with OSRM, the application maps out the actual road paths to give the most accurate driving distances and ETAs.',
    },
    {
        tag: 'PLATFORM',
        tagColor: '#8b5cf6',
        title: 'Driver Portal Now Independent',
        desc: 'Drivers can log in from any device at a dedicated portal. GPS location is sent continuously to the public live map.',
        details: 'To remove the dependency on a single dedicated tablet, drivers can now access the portal via their own smartphones. The new progressive web app uses background geolocation via the Geolocation API to securely sync coordinates with Firebase.',
    },
];

export default function LatestUpdates() {
    const [selectedUpdate, setSelectedUpdate] = useState(null);

    return (
        <section style={{ padding: '6rem 0', position: 'relative' }}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '3.5rem' }}
                >
                    <span style={{
                        display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px',
                        background: 'rgba(139,92,246,0.08)', color: '#8b5cf6',
                        fontWeight: 700, fontSize: '0.8125rem', marginBottom: '1.5rem',
                    }}>
                        What's New
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300,
                        color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em',
                    }}>
                        Latest{' '}
                        <span style={{
                            fontWeight: 700, background: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>Updates</span>
                    </h2>
                </motion.div>

                <div className="updates-grid">

                    {updates.map((u, i) => (
                        <motion.div
                            key={u.title}
                            initial={{ opacity: 0, y: 40, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -5, scale: 1.01 }}
                            style={{
                                padding: '1.75rem',
                                borderRadius: '1.25rem',
                                background: 'rgba(255,255,255,0.85)',
                                backdropFilter: 'blur(12px)',
                                cursor: 'default',
                                transition: 'all 0.3s',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                            className="gradient-border-card"
                        >
                            {/* Tag */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                                    padding: '0.1875rem 0.5rem', borderRadius: '0.375rem',
                                    background: `${u.tagColor}12`, color: u.tagColor,
                                    fontSize: '0.625rem', fontWeight: 800,
                                    textTransform: 'uppercase', letterSpacing: '0.08em',
                                }}>
                                    <Tag style={{ width: '0.5rem', height: '0.5rem' }} />
                                    {u.tag}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 style={{
                                fontSize: '1.1875rem', fontWeight: 800,
                                color: '#0f172a', marginBottom: '0.75rem',
                                lineHeight: 1.35, letterSpacing: '-0.01em',
                            }}>
                                {u.title}
                            </h3>

                            {/* Description */}
                            <p style={{
                                color: '#64748b', fontSize: '0.875rem', fontWeight: 500,
                                lineHeight: 1.7, flex: 1,
                            }}>
                                {u.desc}
                            </p>

                            {/* Read more */}
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '0.25rem',
                                marginTop: '1.25rem', color: '#3b82f6',
                                fontSize: '0.8125rem', fontWeight: 700, cursor: 'pointer'
                            }} onClick={() => setSelectedUpdate(u)}>
                                Read more
                                <ArrowUpRight style={{ width: '0.75rem', height: '0.75rem' }} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedUpdate && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }} onClick={() => setSelectedUpdate(null)}>
                        <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} style={{ background: '#fff', borderRadius: '1.5rem', width: '100%', maxWidth: '32rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()}>
                            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc' }}>
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                                    padding: '0.25rem 0.75rem', borderRadius: '0.375rem',
                                    background: `${selectedUpdate.tagColor}15`, color: selectedUpdate.tagColor,
                                    fontSize: '0.75rem', fontWeight: 800,
                                    textTransform: 'uppercase', letterSpacing: '0.08em',
                                }}>
                                    <Tag style={{ width: '0.625rem', height: '0.625rem' }} />
                                    {selectedUpdate.tag}
                                </span>
                                <button onClick={() => setSelectedUpdate(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={20} /></button>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '1rem', lineHeight: 1.35 }}>
                                    {selectedUpdate.title}
                                </h3>
                                <p style={{ color: '#475569', fontSize: '0.9375rem', lineHeight: 1.6, margin: 0 }}>
                                    {selectedUpdate.details}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
