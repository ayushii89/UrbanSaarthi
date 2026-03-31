import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FEATURES = [
    {
        id: 1,
        title: "Intelligent Bed Availability",
        description: "Real-time tracking of hospital beds with ward-wise capacity to manage emergencies efficiently.",
        image: "/media__1773137367743.jpg"
    },
    {
        id: 2,
        title: "AI-Powered Complaint Redressal",
        description: "File civic issues and let AI automatically draft professional complaints to relevant authorities.",
        image: "/media__1773137393604.jpg"
    },
    {
        id: 3,
        title: "Seamless Registration System",
        description: "Easily register complaints with full details including ward, location, and dark mode support.",
        image: "/media__1773137464661.png"
    },
    {
        id: 4,
        title: "Citywide Broadcasts & Alerts",
        description: "Stay informed with official notices categorized by department, perfectly tailored to your needs.",
        image: "/media__1773137537551.jpg"
    },
    {
        id: 5,
        title: "Live Truck Tracker",
        description: "Real-time GPS with OSRM routes. Powered by Leaflet Maps + Firebase to track municipal vehicles live every second.",
        image: "/media__1773137548869.jpg"
    },
    {
        id: 6,
        title: "Smart Appointment Booking",
        description: "Book clinic visits and specific time slots with ease for hassle-free healthcare access.",
        image: "/media__1773137825484.jpg"
    },
    {
        id: 7,
        title: "Comprehensive Health Facilities",
        description: "Browse detailed doctor rosters and available healthcare facilities like blood banks and X-Rays.",
        image: "/media__1773137838821.jpg"
    },
    {
        id: 8,
        title: "One-Tap Emergency SOS",
        description: "Instantly dispatch emergency civic services directly to your precise GPS location.",
        image: "/media__1773137864052.jpg"
    }
];

const slideVariants = {
    enter: { opacity: 0, x: 30 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 }
};

const imageVariants = {
    enter: { opacity: 0, scale: 0.92 },
    center: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 }
};

export default function FeaturesSlideshow() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % FEATURES.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    const feature = FEATURES[currentIndex];

    return (
        <section style={{
            padding: '80px 0',
            background: '#fff',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative background */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '50%', height: '100%',
                background: '#f8fafc', opacity: 0.5,
                transform: 'skewX(12deg)', transformOrigin: 'top right',
                zIndex: 0
            }} />

            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 24px',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '48px', maxWidth: '700px', margin: '0 auto 48px' }}>
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '16px',
                        lineHeight: 1.2
                    }}>
                        Experience the{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #059669, #14b8a6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Future</span>{' '}
                        of Civic Tech
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: 1.6 }}>
                        UrbanSaarthi brings powerful tools straight to your fingertips.
                        From intelligent hospital tracking to AI-assisted workflows.
                    </p>
                </div>

                {/* Main Card */}
                <div style={{
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
                    borderRadius: '24px',
                    border: '1px solid #bae6fd',
                    boxShadow: '0 25px 60px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)',
                    padding: 'clamp(20px, 4vw, 48px)',
                    maxWidth: '1100px',
                    margin: '0 auto'
                }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '32px',
                        alignItems: 'center'
                    }} className="slideshow-grid">
                        {/* Text Side */}
                        <div style={{ order: 2 }} className="slideshow-text">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ duration: 0.35 }}
                                >
                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '6px 14px',
                                        borderRadius: '999px',
                                        background: '#ecfdf5',
                                        color: '#047857',
                                        fontWeight: 600,
                                        fontSize: '0.8rem',
                                        marginBottom: '16px',
                                        border: '1px solid #a7f3d0'
                                    }}>
                                        <span style={{
                                            width: '8px', height: '8px',
                                            borderRadius: '50%',
                                            background: '#ef4444',
                                            display: 'inline-block',
                                            boxShadow: '0 0 8px rgba(239, 68, 68, 0.4)',
                                            animation: 'badgePulse 2s infinite'
                                        }} />
                                        Feature {feature.id} of {FEATURES.length}
                                    </div>
                                    <h3 style={{
                                        fontSize: 'clamp(1.4rem, 3vw, 2rem)',
                                        fontWeight: 800,
                                        color: '#0f172a',
                                        marginBottom: '12px',
                                        lineHeight: 1.25
                                    }}>
                                        {feature.title}
                                    </h3>
                                    <p style={{
                                        fontSize: '1.05rem',
                                        color: '#64748b',
                                        lineHeight: 1.7
                                    }}>
                                        {feature.description}
                                    </p>
                                </motion.div>
                            </AnimatePresence>

                            {/* Dots */}
                            <div style={{
                                display: 'flex',
                                gap: '8px',
                                marginTop: '24px',
                                paddingTop: '20px',
                                borderTop: '1px solid #f1f5f9',
                                flexWrap: 'wrap'
                            }}>
                                {FEATURES.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentIndex(idx)}
                                        style={{
                                            height: '8px',
                                            width: idx === currentIndex ? '32px' : '8px',
                                            borderRadius: '4px',
                                            background: idx === currentIndex ? '#10b981' : '#e2e8f0',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                            padding: 0
                                        }}
                                        aria-label={`Go to slide ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Image Side */}
                        <div style={{
                            order: 1,
                            position: 'relative',
                            width: '100%',
                            minHeight: '350px',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            background: '#f8fafc',
                            border: '1px solid rgba(0,0,0,0.05)',
                            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.04)'
                        }} className="slideshow-image">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentIndex}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '16px'
                                    }}
                                >
                                    <img
                                        src={feature.image}
                                        alt={feature.title}
                                        style={{
                                            maxWidth: '100%',
                                            maxHeight: '100%',
                                            objectFit: 'contain',
                                            borderRadius: '12px',
                                            filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.08))'
                                        }}
                                        loading="lazy"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Responsive CSS injected via style tag */}
            <style>{`
                @media (min-width: 768px) {
                    .slideshow-grid {
                        grid-template-columns: 5fr 7fr !important;
                    }
                    .slideshow-text { order: 1 !important; }
                    .slideshow-image { 
                        order: 2 !important; 
                        min-height: 420px !important;
                    }
                }
                @media (min-width: 1024px) {
                    .slideshow-image { 
                        min-height: 480px !important;
                    }
                }
            `}</style>
        </section>
    );
}
