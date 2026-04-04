import { motion, useScroll, useTransform } from 'framer-motion';
import { Truck, MapPin, Clock, Route, Stethoscope, User } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const capabilities = [
    { icon: User, title: 'Active Citizens', desc: 'Verified residents actively using the UrbanSaarthi platform daily.', color: '#10B981', stat: '10', suffix: 'k+' },
    { icon: Route, title: 'Smart Services', desc: 'Digitized city services for tracking, reporting, and healthcare.', color: '#0ea5e9', stat: '45', suffix: '+' },
    { icon: Clock, title: 'System Uptime', desc: 'Secure, high-availability infrastructure serving the city 24/7.', color: '#f59e0b', stat: '99', suffix: '.9%' },
    { icon: MapPin, title: 'Support Nodes', desc: 'Dedicated help centers and hospital nodes across the capital.', color: '#8b5cf6', stat: '250', suffix: '+' },
];

/* Animated counter hook */
function useCounter(target, duration = 1500, isVisible = false) {
    const [count, setCount] = useState(0);
    const numTarget = parseInt(target);

    useEffect(() => {
        if (!isVisible || isNaN(numTarget)) return;
        let start = 0;
        const step = Math.max(1, Math.ceil(numTarget / (duration / 16)));
        const timer = setInterval(() => {
            start += step;
            if (start >= numTarget) {
                setCount(numTarget);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);
        return () => clearInterval(timer);
    }, [isVisible, numTarget, duration]);

    if (isNaN(numTarget)) return target; // non-numeric like "24/7"
    return count;
}

function StatCard({ cap, index }) {
    const [isVisible, setVisible] = useState(false);
    const count = useCounter(cap.stat, 1200, isVisible);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onViewportEnter={() => setVisible(true)}
            style={{ textAlign: 'center', cursor: 'default', padding: '0.5rem' }}
            className="stat-card"
        >
            <div style={{
                width: '3.5rem', height: '3.5rem', borderRadius: '1rem',
                background: `linear-gradient(135deg, ${cap.color}18, ${cap.color}08)`,
                border: `1px solid ${cap.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1rem',
                transition: 'transform 0.3s',
            }}>
                <cap.icon style={{ width: '1.375rem', height: '1.375rem', color: cap.color }} />
            </div>
            <p style={{
                fontSize: '1.75rem', fontWeight: 900, color: cap.color,
                marginBottom: '0.25rem', fontFamily: "'Sora', sans-serif",
                letterSpacing: '-0.03em',
            }}>
                {count}{cap.suffix}
            </p>
            <p style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.375rem' }}>{cap.title}</p>
            <p style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500, lineHeight: 1.6 }}>{cap.desc}</p>
        </motion.div>
    );
}

export default function StatsStrip() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

    return (
        <motion.section
            ref={ref}
            style={{
                position: 'relative',
                zIndex: 10,
                maxWidth: '72rem',
                margin: '-2.5rem auto 0',
                padding: '0 1.5rem',
                y,
            }}
        >
            <div className="stats-strip-card" style={{
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(16px)',
                borderRadius: '1.25rem',
                padding: '2.5rem 2rem',
                border: '1px solid rgba(0,0,0,0.06)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
            }}>
                <div className="stats-grid">
                    {capabilities.map((cap, i) => (
                        <StatCard key={cap.title} cap={cap} index={i} />
                    ))}
                </div>
            </div>

            
        </motion.section>
    );
}
