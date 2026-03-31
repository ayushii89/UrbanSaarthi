import { motion } from 'framer-motion';
import { Code2, Globe, Zap } from 'lucide-react';

const badges = [
    {
        icon: Code2,
        label: 'Fully\nOpen Source',
        gradient: 'radial-gradient(circle at 30% 30%, rgba(99,102,241,0.15), rgba(99,102,241,0.05))',
    },
    {
        icon: Globe,
        label: 'Built for\nIndian Cities',
        gradient: 'radial-gradient(circle at 30% 30%, rgba(16,185,129,0.15), rgba(16,185,129,0.05))',
    },
    {
        icon: Zap,
        label: '100%\nFree to Use',
        gradient: 'radial-gradient(circle at 30% 30%, rgba(245,158,11,0.15), rgba(245,158,11,0.05))',
    },
];

export default function TrustBadges() {
    return (
        <section style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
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
                        marginBottom: '0.75rem',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.3,
                    }}
                >
                    Transparent by design.{' '}
                    <span style={{ fontWeight: 700 }}>Free forever.</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    style={{ color: '#64748b', fontSize: '1rem', marginBottom: '3rem', maxWidth: '28rem', margin: '0 auto 3rem' }}
                >
                    No ads, no subscriptions, no hidden costs. Built by students for citizens.
                </motion.p>

                <div className="trust-badges-row" style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
                    {badges.map((badge, i) => (
                        <motion.div
                            key={badge.label}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="trust-orb"
                            style={{
                                width: '160px',
                                height: '160px',
                                borderRadius: '50%',
                                background: badge.gradient,
                                border: '1px solid rgba(148,163,184,0.15)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                cursor: 'default',
                                transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
                                boxShadow: '0 8px 32px rgba(0,0,0,0.04)',
                            }}
                        >
                            <badge.icon style={{ width: '1.75rem', height: '1.75rem', color: '#475569', strokeWidth: 1.5 }} />
                            <span style={{
                                fontSize: '0.8rem',
                                fontWeight: 700,
                                color: '#334155',
                                lineHeight: 1.3,
                                textAlign: 'center',
                                whiteSpace: 'pre-line',
                            }}>
                                {badge.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .trust-orb:hover {
                    transform: translateY(-6px) scale(1.05);
                    box-shadow: 0 16px 48px rgba(99,102,241,0.12) !important;
                    border-color: rgba(99,102,241,0.2) !important;
                }
            `}</style>
        </section>
    );
}
