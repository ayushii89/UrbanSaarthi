import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, AlertTriangle } from 'lucide-react';
import LiveClock from './LiveClock';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const links = [
        { label: 'Home', to: '/' },
        { label: 'Garbage Truck Tracking', to: '/live-map' },
        { label: 'Healthcare', isExternal: false, to: '/healthcare' },
        { label: 'Complaint', isExternal: false, to: '/helpline' },
        { label: 'Broadcast', isExternal: false, to: '/broadcast' },
        { label: 'Profile', isExternal: false, to: '/profile' },
    ];

    return (
        <nav className="navbar-wrap" style={{
            position: 'absolute',
            top: '2rem',
            left: 0,
            right: 0,
            zIndex: 50,
            transition: 'all 0.5s',
            background: scrolled ? 'rgba(15, 23, 42, 0.98)' : 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
            boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none',
        }}>
            <div className="navbar-inner" style={{ maxWidth: '90rem', margin: '0 auto', padding: '0 2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
                    {/* Logo */}
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                        <img
                            src="/logo.png"
                            alt="UrbanSaarthi"
                            style={{
                                width: '2.25rem',
                                height: '2.25rem',
                                objectFit: 'contain',
                            }}
                        />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span className="navbar-logo-text" style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.02em', color: '#f8fafc' }}>
                                UrbanSaarthi
                            </span>
                            <LiveClock className="!text-slate-300" />
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }} className="desktop-nav">
                        {links.map((link) => (
                            link.isExternal ? (
                                <a
                                    key={link.label}
                                    href={link.to}
                                    style={{
                                        position: 'relative',
                                        padding: '0.5rem 0.75rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        borderRadius: '0.5rem',
                                        textDecoration: 'none',
                                        transition: 'all 0.2s',
                                        color: '#cbd5e1',
                                        background: 'transparent',
                                    }}
                                    onMouseEnter={(e) => e.target.style.color = '#34D399'}
                                    onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.to}
                                    end={link.to === '/'}
                                    style={({ isActive }) => ({
                                        position: 'relative',
                                        padding: '0.5rem 0.75rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        borderRadius: '0.5rem',
                                        textDecoration: 'none',
                                        transition: 'all 0.2s',
                                        color: isActive ? '#34D399' : '#cbd5e1',
                                        background: isActive ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    })}
                                >
                                    {link.label}
                                    {link.label === 'Broadcast' && (
                                        <span style={{
                                            background: '#ef4444',
                                            width: '8px',
                                            height: '8px',
                                            borderRadius: '50%',
                                            display: 'inline-block',
                                            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.5)',
                                            animation: 'badgePulse 2s infinite'
                                        }} />
                                    )}
                                </NavLink>
                            )
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="desktop-nav" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <Link
                            to="/emergency"
                            style={{
                                padding: '0.5rem 1rem',
                                fontSize: '0.875rem',
                                fontWeight: 800,
                                color: '#fff',
                                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                border: 'none',
                                borderRadius: '0.75rem',
                                textDecoration: 'none',
                                transition: 'all 0.3s',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.375rem',
                                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.6)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'none';
                                e.currentTarget.style.boxShadow = '0 4px 14px rgba(239, 68, 68, 0.4)';
                            }}
                        >
                            <AlertTriangle size={16} strokeWidth={3} />
                            SOS
                        </Link>
                        {/* Removed Get Started Button */}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="mobile-toggle"
                        style={{
                            display: 'none',
                            padding: '0.5rem',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: '#f8fafc',
                        }}
                    >
                        {mobileOpen ? <X style={{ width: '1.5rem', height: '1.5rem' }} /> : <Menu style={{ width: '1.5rem', height: '1.5rem' }} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div style={{
                    background: 'rgba(15, 23, 42, 0.98)',
                    backdropFilter: 'blur(20px)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                    position: 'absolute',
                    width: '100%',
                    left: 0,
                }}>
                    <div style={{ padding: '1rem' }}>
                        {links.map((link) => (
                            link.isExternal ? (
                                <a
                                    key={link.label}
                                    href={link.to}
                                    style={{
                                        display: 'block',
                                        padding: '0.75rem 1rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        textDecoration: 'none',
                                        borderRadius: '0.75rem',
                                        marginBottom: '0.25rem',
                                        color: '#cbd5e1',
                                    }}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.to}
                                    end={link.to === '/'}
                                    style={({ isActive }) => ({
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '0.75rem 1rem',
                                        fontSize: '0.875rem',
                                        fontWeight: 600,
                                        textDecoration: 'none',
                                        borderRadius: '0.75rem',
                                        marginBottom: '0.25rem',
                                        color: isActive ? '#34D399' : '#cbd5e1',
                                        background: isActive ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                                    })}
                                >
                                    {link.label}
                                    {link.label === 'Broadcast' && (
                                        <span style={{
                                            background: '#ef4444',
                                            width: '8px',
                                            height: '8px',
                                            borderRadius: '50%',
                                            display: 'inline-block',
                                            boxShadow: '0 2px 8px rgba(239, 68, 68, 0.5)',
                                            animation: 'badgePulse 2s infinite'
                                        }} />
                                    )}
                                </NavLink>
                            )
                        ))}
                        <Link
                            to="/emergency"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.75rem 1rem',
                                fontSize: '0.875rem',
                                fontWeight: 800,
                                color: '#fff',
                                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                borderRadius: '0.75rem',
                                textDecoration: 'none',
                                marginTop: '0.5rem',
                                boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)'
                            }}
                        >
                            <AlertTriangle size={18} strokeWidth={3} />
                            EMERGENCY SOS
                        </Link>
                    </div>
                </div>
            )}

            <style>{`
                @media (max-width: 768px) {
                    .desktop-nav { display: none !important; }
                    .mobile-toggle { display: block !important; }
                }
            `}</style>
        </nav>
    );
}
