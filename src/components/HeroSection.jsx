import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, FileText, AlertTriangle, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDES = [
    '/slides/india_gate.png',
    '/slides/red_fort.jpg',
    '/slides/lotus_temple.webp'
];

export default function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section
            className="hero-section"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                paddingTop: '8rem',
                paddingBottom: '5rem',
                overflow: 'hidden',
                background: '#0f172a',
            }}
        >
            {/* Background Slideshow */}
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: 0,
                    }}
                >
                    <img
                        src={SLIDES[currentSlide]}
                        alt="Background slide"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Premium Dark Gradient Overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(15,23,42,0.7) 0%, rgba(15,23,42,0.4) 40%, rgba(15,23,42,0.85) 100%)',
                zIndex: 1,
            }}></div>

            {/* Grid pattern */}
            <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNCkiLz48L3N2Zz4=')", opacity: 0.6, zIndex: 1 }} />

            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2rem', width: '100%', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '48rem', margin: '0 auto', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <div className="energy-glow" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', borderRadius: '9999px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '2rem', zIndex: 1 }}>
                            <span style={{ position: 'relative', display: 'flex', width: '10px', height: '10px' }}>
                                <span style={{ position: 'absolute', display: 'inline-flex', width: '100%', height: '100%', borderRadius: '50%', background: '#34D399', opacity: 0.75, animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite' }}></span>
                                <span style={{ position: 'relative', display: 'inline-flex', width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }}></span>
                            </span>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#e2e8f0', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                AI-Powered Civic Platform
                            </span>
                        </div>

                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 300, color: '#ffffff', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                            <span style={{ fontWeight: 700, display: 'block', marginBottom: '0.25rem' }}>Civic Intelligence.</span>
                            <span style={{ position: 'relative', display: 'inline-block' }}>
                                <span style={{ position: 'relative', zIndex: 10, color: '#ffffff', textShadow: '0 2px 15px rgba(0,0,0,0.8), 0 0 40px rgba(52, 211, 153, 0.4)' }}>
                                    AI Powered.
                                </span>
                                <span style={{ position: 'absolute', bottom: '0.5rem', left: 0, width: '100%', height: '0.75rem', background: 'rgba(16, 185, 129, 0.5)', zIndex: 0, transform: 'rotate(-0.5deg)' }}></span>
                            </span>
                        </h1>

                        <p style={{ fontSize: '1.125rem', color: '#f8fafc', lineHeight: 1.75, maxWidth: '44rem', margin: '0 auto 2.5rem', fontWeight: 600, textShadow: '0 2px 8px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.6)' }}>
                            Empowering citizens with real time ai powered municipal workflow, emergency response, and transparent civic infrastructure.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                            <Link
                                to="/emergency"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2.5rem', background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff', fontWeight: 900, borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(239, 68, 68, 0.5)', textDecoration: 'none', transition: 'all 0.3s', fontSize: '1.125rem', zIndex: 1, letterSpacing: '0.05em' }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(239, 68, 68, 0.6)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'none';
                                    e.currentTarget.style.boxShadow = '0 10px 25px rgba(239, 68, 68, 0.5)';
                                }}
                            >
                                <AlertTriangle style={{ width: '1.5rem', height: '1.5rem' }} strokeWidth={3} />
                                EMERGENCY SOS
                            </Link>
                            <Link
                                to="/live-map"
                                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1rem 2rem', background: '#10B981', color: '#fff', fontWeight: 700, borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)', textDecoration: 'none', transition: 'all 0.3s', fontSize: '1rem', zIndex: 1 }}
                                className="hero-btn-primary"
                            >
                                <MapPin style={{ width: '1.25rem', height: '1.25rem' }} />
                                Track Nearest Truck
                            </Link>
                            <Link
                                to="/healthcare"
                                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1rem 2rem', background: 'linear-gradient(135deg, #0284c7, #2563eb)', color: '#fff', fontWeight: 700, borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(37, 99, 235, 0.3)', textDecoration: 'none', transition: 'all 0.3s', fontSize: '1rem', zIndex: 1 }}
                                className="hero-btn-primary"
                            >
                                <HeartPulse style={{ width: '1.25rem', height: '1.25rem' }} />
                                Healthcare AI+
                            </Link>
                            <Link
                                to="/complaint"
                                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '1rem 2rem', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', fontWeight: 700, borderRadius: '0.75rem', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.4)', textDecoration: 'none', transition: 'all 0.3s', fontSize: '1rem', zIndex: 1 }}
                                className="hero-btn-primary"
                            >
                                <span style={{ fontSize: '1.2rem' }}>✨</span>
                                AI Powered Complaint
                            </Link>
                        </div>

                        {/* Key value props */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="hero-value-props"
                            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginTop: '4rem' }}
                        >
                            {[
                                { icon: '📍', text: 'Real-time GPS Tracking' },
                                { icon: '🚨', text: 'Live Emergency ETA' },
                                { icon: '🗺️', text: 'Ward-Level Insights' },
                                { icon: '📱', text: 'Works on Any Device' },
                            ].map(item => (
                                <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#e2e8f0', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>{item.text}</span>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
