import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
    return (
        <section style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="cta-card-glow cta-inner"
                    style={{
                        position: 'relative',
                        borderRadius: '1.5rem',
                        background: 'linear-gradient(135deg, #059669, #10B981, #34D399)',
                        padding: '4rem 3rem',
                        textAlign: 'center',
                        overflow: 'hidden',
                        boxShadow: '0 25px 60px rgba(16, 185, 129, 0.2)',
                    }}
                >
                    {/* Animated flowing light streaks */}
                    <div className="cta-flow-streak cta-flow-1" />
                    <div className="cta-flow-streak cta-flow-2" />
                    <div className="cta-flow-streak cta-flow-3" />

                    {/* Pattern overlay */}
                    <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNikiLz48L3N2Zz4=')", opacity: 1 }} />

                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#fff', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
                            Track Your Nearest <span style={{ fontWeight: 700 }}>Garbage Truck</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.125rem', maxWidth: '32rem', margin: '0 auto 2.5rem', fontWeight: 500, lineHeight: 1.7 }}>
                            Open the live map, allow GPS access, and see exactly where the trucks are — distance and ETA from your location.
                        </p>
                        <Link
                            to="/live-map"
                            className="cta-btn-glow"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '1rem 2.5rem',
                                background: '#fff',
                                color: '#059669',
                                fontWeight: 800,
                                borderRadius: '0.75rem',
                                textDecoration: 'none',
                                fontSize: '1.0625rem',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                                transition: 'all 0.3s',
                                position: 'relative',
                                zIndex: 10,
                            }}
                        >
                            <MapPin style={{ width: '1.25rem', height: '1.25rem' }} />
                            Open Live Map
                        </Link>
                    </div>
                </motion.div>
            </div>

            
        </section>
    );
}
