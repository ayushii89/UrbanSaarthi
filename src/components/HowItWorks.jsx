import { motion } from 'framer-motion';

const steps = [
    { num: '01', emoji: '🔗', title: 'Services Connect', desc: 'Municipal fleets and emergency vehicles log in via the Driver Portal.' },
    { num: '02', emoji: '🚨', title: 'Dispatch SOS or Live Track', desc: 'Citizens visualize responders on a map and can 1-tap call for urgent help.' },
    { num: '03', emoji: '📍', title: 'Real-time OSRM Routing', desc: 'Get precision turn-by-turn road routing, ETA, and distance updates.' },
    { num: '04', emoji: '📊', title: 'Intelligent Civic Center', desc: 'Admins monitor ward safety and municipal performance on the network.' },
];

export default function HowItWorks() {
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
                    <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.8125rem', marginBottom: '1.5rem' }}>
                        Simple to Use
                    </span>
                    <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                        How It{' '}
                        <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Works</span>
                    </h2>
                </motion.div>

                <div className="steps-grid">
                    {steps.map((s, i) => (
                        <motion.div
                            key={s.num}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, margin: "-15% 0px -15% 0px" }}
                            variants={{
                                hidden: { opacity: 0.5, scale: 0.95, y: 20 },
                                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                            style={{
                                textAlign: 'center',
                                padding: '2rem 1.5rem',
                                borderRadius: '1.25rem',
                                background: '#fff',
                                border: '1px solid #e2e8f0',
                                transition: 'all 0.3s, opacity 0.5s',
                                cursor: 'default',
                                overflow: 'hidden'
                            }}
                            className="step-card"
                        >
                            <div style={{
                                width: '4rem',
                                height: '4rem',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #10B981, #059669)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.25rem',
                                fontSize: '1.75rem',
                                boxShadow: '0 8px 20px rgba(16,185,129,0.2)',
                            }}>
                                {s.emoji}
                            </div>
                            <div style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Step {s.num}</div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}>{s.title}</h3>

                            <motion.div
                                variants={{
                                    hidden: { height: 0, opacity: 0, scale: 0.9 },
                                    visible: { height: 'auto', opacity: 1, scale: 1, transition: { duration: 0.4, delay: 0.15 } }
                                }}
                            >
                                <p style={{ color: '#64748b', fontWeight: 500, lineHeight: 1.7, fontSize: '0.9375rem', margin: '0.5rem 0 0 0' }}>
                                    {s.desc}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .step-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.06); border-color: rgba(16,185,129,0.3); }
            `}</style>
        </section>
    );
}
