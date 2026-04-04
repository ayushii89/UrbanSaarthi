import { motion } from 'framer-motion';
import { Newspaper, Clock, ChevronRight, TrendingUp, GraduationCap, HeartPulse, Briefcase, Wheat, Shield } from 'lucide-react';

const newsItems = [
    {
        icon: Briefcase,
        category: 'Employment',
        color: '#3b82f6',
        title: 'New Employment Scheme for 5 Million Jobs',
        desc: 'Government introduces a comprehensive employment program targeting multiple sectors including IT, manufacturing, and agriculture.',
        date: 'Mar 28, 2026',
    },
    {
        icon: GraduationCap,
        category: 'Education',
        color: '#8b5cf6',
        title: 'Education Scholarship Benefits Extended',
        desc: 'Scholarship benefits expanded to cover more students from economically weaker sections across all states.',
        date: 'Mar 25, 2026',
    },
    {
        icon: HeartPulse,
        category: 'Healthcare',
        color: '#ef4444',
        title: 'Healthcare Initiative for 10 Crore Families',
        desc: 'New health insurance scheme provides comprehensive coverage to additional families across India under Ayushman Bharat.',
        date: 'Mar 22, 2026',
    },
    {
        icon: Wheat,
        category: 'Agriculture',
        color: '#65a30d',
        title: 'PM-KISAN Installment Disbursed to 9 Crore Farmers',
        desc: 'Latest installment under PM-KISAN scheme credited directly to registered farmer bank accounts nationwide.',
        date: 'Mar 20, 2026',
    },
    {
        icon: Shield,
        category: 'Digital Governance',
        color: '#0ea5e9',
        title: 'DigiLocker Crosses 200 Million Users',
        desc: 'India\'s digital document wallet platform achieves major milestone with government services integration.',
        date: 'Mar 18, 2026',
    },
    {
        icon: TrendingUp,
        category: 'Economy',
        color: '#10b981',
        title: 'Startup India: 1 Lakh Startups Registered',
        desc: 'India reaches the milestone of 100,000 DPIIT-recognized startups creating lakhs of new employment opportunities.',
        date: 'Mar 15, 2026',
    },
];

export default function NewsUpdates() {
    return (
        <section className="news-updates-section">
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '3rem' }}
                >
                    <div className="news-badge">
                        <Newspaper style={{ width: '0.875rem', height: '0.875rem' }} />
                        News & Announcements
                    </div>
                    <h2 className="news-heading">
                        Latest Government{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #10b981, #0ea5e9)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Updates
                        </span>
                    </h2>
                    <p className="news-subtitle">
                        Stay informed about the latest government announcements, policy updates, and scheme launches.
                    </p>
                </motion.div>

                {/* News Grid */}
                <div className="news-grid">
                    {newsItems.map((item, i) => (
                        <motion.a
                            key={item.title}
                            href="#"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className="news-card"
                            style={{ '--news-color': item.color }}
                        >
                            {/* Category tag */}
                            <div className="news-card-tag" style={{
                                background: `${item.color}12`,
                                color: item.color,
                                border: `1px solid ${item.color}25`,
                            }}>
                                <item.icon style={{ width: '0.75rem', height: '0.75rem' }} />
                                {item.category}
                            </div>

                            <h3 className="news-card-title">{item.title}</h3>
                            <p className="news-card-desc">{item.desc}</p>

                            <div className="news-card-footer">
                                <span className="news-card-date">
                                    <Clock style={{ width: '0.75rem', height: '0.75rem' }} />
                                    {item.date}
                                </span>
                                <span className="news-card-read" style={{ color: item.color }}>
                                    Read More <ChevronRight style={{ width: '0.75rem', height: '0.75rem' }} />
                                </span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
