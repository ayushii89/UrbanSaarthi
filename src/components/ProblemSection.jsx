import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const problems = [
    {
        emoji: '❓',
        title: 'Zero Live Visibility',
        desc: 'Citizens lack real-time visibility into municipal operations. You wait blindly for civic and emergency services.',
    },
    {
        emoji: '⚠️',
        title: 'Delayed Responses',
        desc: 'Without precise GPS tracking, critical response fleets (ambulance, fire, police) face delays and detours.',
    },
    {
        emoji: '🚫',
        title: 'Opaque Infrastructure',
        desc: 'Municipal logistics (waste trucks, street sweeping) operate without transparent, verifiable tracking data.',
    },
];

export default function ProblemSection() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

    return (
        <section ref={sectionRef} style={{ padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* Parallax background accent */}
            <motion.div style={{
                position: 'absolute', top: '20%', right: '-15%',
                width: '40%', height: '60%', borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(239,68,68,0.04) 0%, transparent 70%)',
                filter: 'blur(40px)', pointerEvents: 'none', y: bgY,
            }} />

            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', position: 'relative' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    style={{ textAlign: 'center', marginBottom: '3.5rem' }}
                >
                    <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: '#fef2f2', color: '#ef4444', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '1.5rem' }}>
                        The Problem
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        Civic Operations are{' '}
                        <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #ef4444, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Opaque</span>
                    </h2>
                    <p style={{ color: '#64748b', maxWidth: '36rem', margin: '0 auto', fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.7 }}>
                        Millions of households suffer from a lack of real-time visibility into civic functionality.
                    </p>
                </motion.div>

                <div className="problem-grid">
                    {problems.map((p, i) => (
                        <motion.div
                            key={p.title}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, rotateY: i % 2 === 0 ? -8 : 8 }}
                            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -6, scale: 1.02, boxShadow: '0 20px 50px rgba(239, 68, 68, 0.08)' }}
                            style={{
                                padding: '2rem',
                                borderRadius: '1.25rem',
                                background: 'rgba(255,255,255,0.9)',
                                backdropFilter: 'blur(8px)',
                                border: '1px solid #fee2e2',
                                cursor: 'default',
                                perspective: '800px',
                            }}
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 + 0.2, type: 'spring', stiffness: 300, damping: 15 }}
                                style={{ fontSize: '2.5rem', marginBottom: '1.25rem', lineHeight: 1 }}
                            >
                                {p.emoji}
                            </motion.div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.75rem' }}>{p.title}</h3>
                            <p style={{ color: '#64748b', lineHeight: 1.7, fontSize: '0.9375rem', fontWeight: 500 }}>{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
