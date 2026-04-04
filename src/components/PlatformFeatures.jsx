import { motion } from 'framer-motion';
import {
    Globe, MapPinned, LayoutGrid, Map, FileSearch,
    Sparkles, Users, Languages
} from 'lucide-react';

const features = [
    {
        icon: Globe,
        title: 'Unified Civic Portal',
        desc: 'One platform connecting every government service, municipal department, and civic scheme — no more juggling dozens of websites.',
        color: '#3b82f6',
        gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    },
    {
        icon: MapPinned,
        title: 'My Region Dashboard',
        desc: 'Personalized local map, ward-level tracking, nearby services, and region-specific government links — all in one view.',
        color: '#10b981',
        gradient: 'linear-gradient(135deg, #10b981, #059669)',
    },
    {
        icon: LayoutGrid,
        title: 'All Government Services',
        desc: 'Direct access to 12+ service categories — Identity Documents, Health, Education, Housing, Employment, Finance, Transport, and more.',
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    },
    {
        icon: FileSearch,
        title: 'Report & Track Civic Issues',
        desc: 'File geo-tagged complaints with AI-generated descriptions, track resolution status in real-time, and get transparent timelines.',
        color: '#ef4444',
        gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
    },
    {
        icon: Sparkles,
        title: 'AI-Powered Healthcare',
        desc: 'Book appointments, track bed availability, consult AI medical assistant, and manage prescriptions — all fully integrated.',
        color: '#8b5cf6',
        gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    },
    {
        icon: Users,
        title: 'Civic Engagement Hub',
        desc: 'Stay informed with city broadcasts, participate in community updates, and engage with real-time municipal communications.',
        color: '#ec4899',
        gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
    },
    {
        icon: Map,
        title: 'Live GPS Tracking',
        desc: 'Track municipal garbage trucks in real-time with OSRM road routing, ETAs, and intelligent route optimization.',
        color: '#14b8a6',
        gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
    },
    {
        icon: Languages,
        title: 'Multilingual & Accessible',
        desc: 'Full Hindi and English support across every section. Designed for accessibility on mobile, tablet, and desktop for every citizen.',
        color: '#0ea5e9',
        gradient: 'linear-gradient(135deg, #0ea5e9, #0284c7)',
    },
];

export default function PlatformFeatures() {
    return (
        <section className="platform-features-section">
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '3.5rem' }}
                >
                    <div className="pf-badge">
                        <Sparkles style={{ width: '0.875rem', height: '0.875rem' }} />
                        Platform Capabilities
                    </div>
                    <h2 className="pf-heading">
                        Everything You Need,{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            In One Place
                        </span>
                    </h2>
                    <p className="pf-subtitle">
                        UrbanSaarthi bridges the gap between citizens and governance through real-time data, AI intelligence, and seamless civic services.
                    </p>
                </motion.div>

                {/* Features Grid */}
                <div className="pf-grid">
                    {features.map((feat, i) => (
                        <motion.div
                            key={feat.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="pf-card"
                        >
                            <div className="pf-card-icon" style={{ background: feat.gradient }}>
                                <feat.icon style={{ width: '1.25rem', height: '1.25rem', color: '#fff', strokeWidth: 2 }} />
                            </div>
                            <h3 className="pf-card-title">{feat.title}</h3>
                            <p className="pf-card-desc">{feat.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
