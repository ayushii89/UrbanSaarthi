import { motion } from 'framer-motion';
import { Users, Trash2, Map, AlertCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const delhiStats = [
    {
        label: 'Population (Delhi NCR)',
        value: '3.2 Crore',
        sub: '~32 Million Residents',
        icon: Users,
        color: '#3b82f6',
        bg: '#eff6ff',
    },
    {
        label: 'Daily Solid Waste',
        value: '11,300',
        sub: 'Metric Tons / Day',
        icon: Trash2,
        color: '#f59e0b',
        bg: '#fffbeb',
    },
    {
        label: 'MCD Wards',
        value: '250',
        sub: 'Municipal Zones',
        icon: Map,
        color: '#10B981',
        bg: '#f0fdf4',
    },
    {
        label: 'Legacy Waste (Landfills)',
        value: '20M+',
        sub: 'Tons in Ghazipur, Okhla & Bhalswa',
        icon: AlertCircle,
        color: '#ef4444',
        bg: '#fef2f2',
    },
];

export default function ImpactPage() {
    return (
        <PageTransition>
            {/* Hero Section */}
            <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '3rem', background: 'linear-gradient(135deg, #f8fafc 0%, #fff 40%, rgba(16,185,129,0.03) 100%)' }}>
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} style={{ textAlign: 'center' }}>
                        <span style={{ display: 'inline-block', padding: '0.375rem 1rem', borderRadius: '9999px', background: 'rgba(16,185,129,0.1)', color: '#10B981', fontWeight: 700, fontSize: '0.875rem', marginBottm: '1.5rem' }}>
                            Delhi City Overview
                        </span>
                        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
                            The Scale of the{' '}
                            <span style={{ fontWeight: 700, background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Challenge</span>
                        </h1>
                        <p style={{ fontSize: '1.125rem', color: '#64748b', maxWidth: '42rem', margin: '0 auto', fontWeight: 500, lineHeight: 1.7 }}>
                            Managing solid waste in one of the world's most populous regions requires massive daily effort and citizen cooperation.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Delhi Stats Grid */}
            <section style={{ paddingBottom: '9rem' }}>
                <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                        {delhiStats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                style={{
                                    background: '#fff',
                                    borderRadius: '1.25rem',
                                    padding: '2rem',
                                    border: '1px solid #e2e8f0',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                }}
                                className="stat-card"
                            >
                                <div style={{ width: '4rem', height: '4rem', borderRadius: '1rem', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                                    <stat.icon style={{ width: '2rem', height: '2rem', color: stat.color }} />
                                </div>
                                <h3 className="impact-stat-value" style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', marginBottom: '0.25rem', lineHeight: 1 }}>{stat.value}</h3>
                                <p style={{ fontSize: '1.0625rem', fontWeight: 800, color: '#334155', marginBottom: '0.5rem' }}>{stat.label}</p>
                                <p style={{ fontSize: '0.875rem', color: '#64748b', fontWeight: 500 }}>{stat.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
                .stat-card:hover { transform: translateY(-4px); border-color: #cbd5e1; }
            `}</style>
        </PageTransition>
    );
}
