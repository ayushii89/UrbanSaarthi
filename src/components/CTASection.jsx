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

            <style>{`
                /* Green flowing light streaks across the card */
                .cta-flow-streak {
                    position: absolute;
                    width: 200%;
                    height: 60px;
                    opacity: 0.12;
                    filter: blur(30px);
                    pointer-events: none;
                    z-index: 1;
                }
                .cta-flow-1 {
                    top: 20%;
                    left: -50%;
                    background: linear-gradient(90deg, transparent, #a7f3d0, #6ee7b7, #34d399, transparent);
                    animation: flow-sweep 4s ease-in-out infinite;
                }
                .cta-flow-2 {
                    top: 55%;
                    left: -50%;
                    background: linear-gradient(90deg, transparent, #6ee7b7, #a7f3d0, transparent);
                    animation: flow-sweep 5s ease-in-out infinite 1.5s;
                }
                .cta-flow-3 {
                    top: 75%;
                    left: -50%;
                    background: linear-gradient(90deg, transparent, #d1fae5, #6ee7b7, transparent);
                    animation: flow-sweep 3.5s ease-in-out infinite 0.8s;
                }
                @keyframes flow-sweep {
                    0% { transform: translateX(-30%); opacity: 0.06; }
                    50% { transform: translateX(30%); opacity: 0.15; }
                    100% { transform: translateX(-30%); opacity: 0.06; }
                }

                /* Card outer glow pulse */
                .cta-card-glow {
                    animation: card-glow-pulse 3s ease-in-out infinite;
                }
                @keyframes card-glow-pulse {
                    0%, 100% { box-shadow: 0 25px 60px rgba(16, 185, 129, 0.2); }
                    50% { box-shadow: 0 25px 80px rgba(16, 185, 129, 0.35), 0 0 40px rgba(52, 211, 153, 0.15); }
                }

                /* Button green shimmer border */
                .cta-btn-glow {
                    overflow: hidden;
                }
                .cta-btn-glow::before {
                    content: '';
                    position: absolute;
                    inset: -2px;
                    border-radius: inherit;
                    background: linear-gradient(90deg, #10B981, #34D399, #6EE7B7, #34D399, #10B981);
                    background-size: 300% 100%;
                    animation: green-shimmer 2.5s ease-in-out infinite;
                    z-index: -1;
                    opacity: 0.8;
                }
                .cta-btn-glow::after {
                    content: '';
                    position: absolute;
                    inset: 2px;
                    border-radius: inherit;
                    background: #fff;
                    z-index: -1;
                }
                @keyframes green-shimmer {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .cta-btn-glow:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 14px 40px rgba(16,185,129,0.3) !important;
                }
            `}</style>
        </section>
    );
}
