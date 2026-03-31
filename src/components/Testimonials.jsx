import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "UrbanSaarthi completely changed how I deal with garbage collection. I can see the truck on the map and plan my morning accordingly. No more waiting at the gate!",
        name: "Priya Sharma",
        role: "Resident, Saket, South Delhi",
        avatar: "PS",
        rating: 5,
    },
    {
        quote: "As a driver, the portal makes my job transparent. My supervisors can see my route in real-time, and citizens know exactly when I'll arrive. It builds trust.",
        name: "Rajesh Kumar",
        role: "Truck Driver, Ward GBT-1001",
        avatar: "RK",
        rating: 5,
    },
    {
        quote: "We reduced missed collection complaints by showing citizens live truck positions. The data helps us optimize routes and hold operators accountable.",
        name: "Dr. Anita Desai",
        role: "Municipal Commissioner, South MCD",
        avatar: "AD",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* Ambient background */}
            <div style={{
                position: 'absolute', top: '30%', left: '-10%', width: '35%', height: '50%',
                borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(59,130,246,0.05) 0%, transparent 70%)',
                filter: 'blur(50px)', pointerEvents: 'none',
            }} />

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
                        background: 'rgba(59,130,246,0.08)', color: '#3b82f6',
                        fontWeight: 700, fontSize: '0.8125rem', marginBottom: '1.5rem',
                    }}>
                        What People Say
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900,
                        color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em',
                    }}>
                        Trusted by{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        }}>Communities</span>
                    </h2>
                </motion.div>

                <div className="testimonial-grid">

                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -4, boxShadow: '0 20px 50px rgba(0,0,0,0.08)' }}
                            style={{
                                position: 'relative',
                                padding: '2rem',
                                borderRadius: '1.25rem',
                                background: 'rgba(255,255,255,0.85)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid transparent',
                                backgroundClip: 'padding-box',
                                cursor: 'default',
                                transition: 'all 0.3s',
                            }}
                            className="gradient-border-card"
                        >
                            {/* Quote icon */}
                            <Quote style={{
                                width: '1.5rem', height: '1.5rem', color: '#e2e8f0',
                                marginBottom: '1rem', transform: 'rotate(180deg)',
                            }} />

                            {/* Rating stars */}
                            <div style={{ display: 'flex', gap: '0.125rem', marginBottom: '1rem' }}>
                                {Array.from({ length: t.rating }).map((_, j) => (
                                    <Star key={j} style={{ width: '0.875rem', height: '0.875rem', fill: '#f59e0b', color: '#f59e0b' }} />
                                ))}
                            </div>

                            {/* Quote text */}
                            <p style={{
                                color: '#475569', fontSize: '0.9375rem', fontWeight: 500,
                                lineHeight: 1.75, marginBottom: '1.5rem', fontStyle: 'italic',
                            }}>
                                "{t.quote}"
                            </p>

                            {/* Author */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                    width: '2.75rem', height: '2.75rem', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: '#fff', fontWeight: 800, fontSize: '0.8125rem',
                                    letterSpacing: '0.02em',
                                }}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <p style={{ fontWeight: 800, color: '#0f172a', fontSize: '0.9375rem', margin: 0 }}>{t.name}</p>
                                    <p style={{ color: '#94a3b8', fontSize: '0.75rem', fontWeight: 600, margin: 0 }}>{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
