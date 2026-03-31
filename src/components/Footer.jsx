
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

const footerLinks = [
    { label: 'Live Map', to: '/live-map' },
];

const quickLinks = [
    { label: 'Track Trucks', to: '/live-map' },
    { label: 'Driver Portal', to: '/driver.html' },
    { label: 'Blood Bank', isExternal: false, to: '/blood-bank' },
];

export default function Footer() {
    const footerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"]
    });

    const blobScale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
    const blobOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

    return (
        <footer ref={footerRef} style={{
            position: 'relative',
            overflow: 'hidden',
            paddingTop: '5rem',
            paddingBottom: '2rem',
        }}>
            {/* City skyline background image */}
            <div style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
            }}>
                <img
                    src="/footer_city_bg.png"
                    alt="City skyline"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center bottom',
                    }}
                />
                {/* Dark overlay for readability */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(10,15,30,0.92) 0%, rgba(10,15,30,0.85) 50%, rgba(10,15,30,0.75) 100%)',
                }} />
            </div>

            {/* Animated accent blobs */}
            <motion.div style={{
                position: 'absolute',
                bottom: '-25%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '150%',
                height: '85%',
                borderRadius: '50% 50% 0 0',
                background: 'radial-gradient(ellipse at 50% 100%, rgba(16,185,129,0.15) 0%, rgba(16,185,129,0.08) 30%, transparent 60%)',
                pointerEvents: 'none',
                filter: 'blur(20px)',
                scale: blobScale,
                opacity: blobOpacity,
            }} />

            {/* Gradient separator line */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: '10%',
                right: '10%',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.5) 30%, rgba(52,211,153,0.4) 60%, transparent)',
                zIndex: 10,
            }} />

            <div style={{ maxWidth: '90rem', margin: '0 auto', padding: '0 2.5rem', position: 'relative', zIndex: 10 }}>

                {/* Top section — logo + grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    className="footer-grid"
                    style={{
                        marginBottom: '4rem',
                    }}
                >
                    {/* Brand column */}
                    <div>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', marginBottom: '1rem' }}>
                            <img src="/logo.png" alt="UrbanSaarthi" style={{ width: '2.5rem', height: '2.5rem', objectFit: 'contain' }} />
                            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>UrbanSaarthi</span>
                        </Link>
                        <p style={{ fontSize: '0.9375rem', color: '#94a3b8', fontWeight: 500, lineHeight: 1.7, marginBottom: '1.5rem' }}>
                            AI-Powered Civic Intelligence Platform. Empowering cities through data transparency & real-time tracking for cleaner communities.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <a href="#" style={{
                                width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#94a3b8', textDecoration: 'none', transition: 'all 0.2s',
                                fontSize: '0.875rem',
                            }} className="social-icon">𝕏</a>
                            <a href="#" style={{
                                width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#94a3b8', textDecoration: 'none', transition: 'all 0.2s',
                                fontSize: '0.875rem',
                            }} className="social-icon">in</a>
                            <a href="#" style={{
                                width: '2.25rem', height: '2.25rem', borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: '#94a3b8', textDecoration: 'none', transition: 'all 0.2s',
                                fontSize: '0.875rem',
                            }} className="social-icon">▶</a>
                        </div>
                    </div>

                    {/* Platform */}
                    <div>
                        <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#e2e8f0', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Platform</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {footerLinks.map(link => (
                                <Link key={link.label} to={link.to} className="footer-link"
                                    style={{ fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#e2e8f0', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Resources</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {quickLinks.map(link => (
                                link.to.endsWith('.html') ? (
                                    <a key={link.label} href={link.to} className="footer-link"
                                        style={{ fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>
                                        {link.label}
                                    </a>
                                ) : (
                                    <Link key={link.label} to={link.to} className="footer-link"
                                        style={{ fontSize: '0.875rem', fontWeight: 600, color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>
                                        {link.label}
                                    </Link>
                                )
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#e2e8f0', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Contact</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>
                                <Mail style={{ width: '0.875rem', height: '0.875rem', color: '#64748b' }} />
                                urbansaarthi@gmail.com
                            </div>

                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.875rem', color: '#94a3b8', fontWeight: 500 }}>
                                <MapPin style={{ width: '0.875rem', height: '0.875rem', color: '#64748b', flexShrink: 0, marginTop: '0.125rem' }} />
                                NIT Rourkela, Odisha 769008
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Horizontal scrolling ticker — dark AI-powered theme */}
                <div style={{
                    overflow: 'hidden', position: 'relative', marginBottom: '2rem',
                    padding: '1rem 0', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)',
                    background: 'rgba(0,0,0,0.3)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '0.5rem',
                }}>
                    <div style={{ position: 'absolute', left: 0, top: 0, width: '5rem', height: '100%', background: 'linear-gradient(90deg, rgba(10,15,30,0.95), transparent)', zIndex: 5 }} />
                    <div style={{ position: 'absolute', right: 0, top: 0, width: '5rem', height: '100%', background: 'linear-gradient(270deg, rgba(10,15,30,0.95), transparent)', zIndex: 5 }} />
                    <p className="animate-ticker" style={{
                        fontSize: '0.8125rem', fontWeight: 700, color: '#10B981', whiteSpace: 'nowrap',
                        letterSpacing: '0.15em', textTransform: 'uppercase',
                    }}>
                        UrbanSaarthi ✦ AI-Powered Civic Platform ✦ Smart Waste Management ✦ AI Route Optimization ✦ Machine Learning Analytics ✦ Real-Time GPS ✦ AI Emergency Response ✦ Firebase Powered ✦ Intelligent City Solutions ✦ AI-Driven Clean Cities ✦ OSRM Routing ✦ NIT Rourkela ✦ UrbanSaarthi ✦ AI-Powered Civic Platform ✦ Smart Waste Management ✦ AI Route Optimization
                    </p>
                </div>

                {/* Bottom bar */}
                <div className="footer-bottom" style={{
                    paddingTop: '1.5rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                }}>
                    <p style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500 }}>
                        © {new Date().getFullYear()} UrbanSaarthi Inc. All rights reserved.
                    </p>
                    <div className="footer-bottom-links" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <a href="#" className="footer-link" style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#64748b', textDecoration: 'none' }}>Privacy Policy</a>
                        <a href="#" className="footer-link" style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#64748b', textDecoration: 'none' }}>Terms of Service</a>
                        <span style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            Made by <span style={{ color: '#f43f5e', fontWeight: 600 }}>TechSaarthi</span>
                        </span>
                    </div>
                </div>
            </div>

            <style>{`
                .footer-link:hover { color: #10B981 !important; }
                .social-icon:hover { background: #10B981 !important; color: #fff !important; border-color: #10B981 !important; transform: translateY(-2px); }
                @media (max-width: 768px) {
                    .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
                }
                @media (max-width: 480px) {
                    .footer-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </footer>
    );
}
