import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimation, useMotionValue } from 'framer-motion';
import { Bell, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const broadcasts = [
    {
        id: 1,
        type: 'alert',
        source: 'Delhi Jal Board',
        title: 'Water Supply Disruption',
        time: '2 hours ago',
        desc: 'Pipeline repair in South Delhi. Expect low pressure until 8 PM today.',
        icon: <AlertTriangle style={{ color: '#ef4444', width: '1.25rem', height: '1.25rem' }} />
    },
    {
        id: 2,
        type: 'info',
        source: 'Municipal Corp',
        title: 'New Waste Collection Route',
        time: '5 hours ago',
        desc: 'Ward 45 routes have been optimized. Check the Live Map for updated ETAs.',
        icon: <Info style={{ color: '#3b82f6', width: '1.25rem', height: '1.25rem' }} />
    },
    {
        id: 3,
        type: 'success',
        source: 'Healthcare Dept',
        title: 'Blood Donation Drive Success',
        time: '1 day ago',
        desc: 'Over 500 units collected at AIIMS. Thank you to all Civic Heroes!',
        icon: <CheckCircle2 style={{ color: '#10b981', width: '1.25rem', height: '1.25rem' }} />
    },
    {
        id: 4,
        type: 'info',
        source: 'Traffic Police',
        title: 'Road Closure on Ring Road',
        time: '1 day ago',
        desc: 'Construction from Lajpat Nagar to Ashram. Please use alternate routes.',
        icon: <Info style={{ color: '#f59e0b', width: '1.25rem', height: '1.25rem' }} />
    }
];

// Duplicate for seamless infinite scrolling
const extendedBroadcasts = [...broadcasts, ...broadcasts, ...broadcasts];

export default function BroadcastSlider() {
    const containerRef = useRef(null);
    const [width, setWidth] = useState(0);
    const controls = useAnimation();
    const x = useMotionValue(0);
    const navigate = useNavigate();
    const [isDragging, setIsDragging] = useState(false);
    const [readCards, setReadCards] = useState(new Set());

    const unreadCount = broadcasts.length - readCards.size;

    useEffect(() => {
        if (containerRef.current) {
            setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
        }
    }, []);

    useEffect(() => {
        controls.start({
            x: -setWidth,
            transition: {
                duration: 20,
                ease: "linear",
                repeat: Infinity,
                repeatType: "loop"
            }
        });
    }, [controls, setWidth]);

    const handleHoverStart = () => {
        controls.stop();
    };

    const handleHoverEnd = () => {
        controls.start({
            x: [-width, 0],
            transition: {
                duration: 40,
                ease: "linear",
                repeat: Infinity,
            }
        });
    };

    const handleCardClick = (b) => {
        if (isDragging) return;
        // Mark as read to reduce badge count
        setReadCards(prev => {
            const next = new Set(prev);
            next.add(b.id);
            return next;
        });
        // Navigate to the broadcast page for detailed view
        navigate('/broadcast');
    };

    return (
        <section style={{
            padding: '2.5rem 0',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,255,255,0.9))',
            backdropFilter: 'blur(16px)',
            borderTop: '1px solid rgba(255,255,255,0.5)',
            borderBottom: '1px solid rgba(255,255,255,0.5)',
            position: 'relative',
            overflow: 'hidden',
            zIndex: 10,
            boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
        }}>
            <div className="broadcast-container" style={{ maxWidth: '90rem', margin: '0 auto', display: 'flex', alignItems: 'center', padding: '0 1.5rem', width: '100%' }}>
                <div className="broadcast-header" style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    paddingRight: '2rem', borderRight: '2px solid rgba(0,0,0,0.08)',
                    marginRight: '2rem', flexShrink: 0, position: 'relative', zIndex: 10
                }}>
                    <div className="broadcast-icon-pulse" style={{
                        width: '3rem', height: '3rem',
                        background: 'linear-gradient(135deg, #ef4444, #f97316)',
                        borderRadius: '50%', display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: '#fff',
                        boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)',
                        position: 'relative',
                    }}>
                        <Bell style={{ width: '1.5rem', height: '1.5rem', fill: '#fff' }} />
                        {/* Unread notification badge */}
                        {unreadCount > 0 && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="notification-badge-pulse"
                                style={{
                                    position: 'absolute',
                                    top: '-6px',
                                    right: '-6px',
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '50%',
                                    background: '#ef4444',
                                    color: '#fff',
                                    fontSize: '0.6875rem',
                                    fontWeight: 900,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '2px solid #fff',
                                    boxShadow: '0 2px 8px rgba(239, 68, 68, 0.5)',
                                    zIndex: 20,
                                }}
                            >
                                {unreadCount}
                            </motion.div>
                        )}
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            City Broadcasts
                            {unreadCount > 0 && (
                                <span style={{
                                    fontSize: '0.625rem',
                                    fontWeight: 800,
                                    color: '#fff',
                                    background: 'linear-gradient(135deg, #ef4444, #f97316)',
                                    padding: '2px 8px',
                                    borderRadius: '9999px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    lineHeight: '1.5',
                                }}>
                                    {unreadCount} New
                                </span>
                            )}
                        </h3>
                        <p style={{ fontSize: '0.8125rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                            Live Updates
                        </p>
                    </div>
                </div>

                <div className="broadcast-track-container" style={{ overflow: 'hidden', flex: 1, width: '100%', position: 'relative', padding: '0.5rem 0' }} ref={containerRef}>
                    <motion.div
                        style={{ display: 'flex', gap: '1.5rem', x }}
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ ease: "linear", duration: 30, repeat: Infinity }}
                        onHoverStart={handleHoverStart}
                        onHoverEnd={handleHoverEnd}
                        drag="x"
                        dragConstraints={containerRef}
                        whileTap={{ cursor: 'grabbing' }}
                        onDragStart={() => setIsDragging(true)}
                        onDragEnd={() => setTimeout(() => setIsDragging(false), 150)}
                        className="broadcast-track"
                    >
                        {extendedBroadcasts.map((b, i) => {
                            const isUnread = !readCards.has(b.id);
                            return (
                                <div
                                    key={`broadcast-${b.id}-${i}`}
                                    onClick={() => handleCardClick(b)}
                                    className="broadcast-card"
                                    style={{
                                        flexShrink: 0,
                                        width: '320px',
                                        background: isUnread ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.7)',
                                        backdropFilter: 'blur(8px)',
                                        borderRadius: '1.25rem',
                                        padding: '1.5rem',
                                        border: isUnread ? '1.5px solid rgba(239, 68, 68, 0.15)' : '1px solid rgba(255, 255, 255, 0.8)',
                                        boxShadow: isUnread
                                            ? '0 4px 20px rgba(239, 68, 68, 0.08), inset 0 0 0 1px rgba(255,255,255,0.5)'
                                            : '0 4px 15px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(255,255,255,0.5)',
                                        cursor: 'pointer',
                                        userSelect: 'none',
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}>
                                    {/* NEW pill for unread */}
                                    {isUnread && (
                                        <div style={{
                                            position: 'absolute', top: '12px', right: '12px',
                                            background: 'linear-gradient(135deg, #ef4444, #f97316)',
                                            color: '#fff', fontSize: '0.5625rem', fontWeight: 900,
                                            padding: '2px 8px', borderRadius: '9999px',
                                            textTransform: 'uppercase', letterSpacing: '0.08em',
                                            zIndex: 2,
                                            animation: 'newPillPulse 2s infinite',
                                        }}>NEW</div>
                                    )}
                                    <div className="card-gradient-bg" style={{
                                        position: 'absolute', top: 0, right: 0, width: '100px', height: '100px',
                                        background: `radial-gradient(circle, ${b.type === 'alert' ? 'rgba(239, 68, 68, 0.1)' : b.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)'} 0%, rgba(255,255,255,0) 70%)`,
                                        borderRadius: '50%', transform: 'translate(30%, -30%)', pointerEvents: 'none'
                                    }} />
                                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
                                        <div style={{
                                            padding: '0.5rem', borderRadius: '0.75rem',
                                            background: b.type === 'alert' ? 'rgba(239, 68, 68, 0.1)' : b.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                        }}>
                                            {b.icon}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: b.type === 'alert' ? '#ef4444' : b.type === 'success' ? '#10b981' : '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.125rem' }}>{b.source}</div>
                                            <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>{b.time}</div>
                                        </div>
                                    </div>
                                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem', position: 'relative', zIndex: 1 }}>{b.title}</h4>
                                    <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>{b.desc}</p>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>

            {/* Gradient Fades for Smooth Illusion */}
            <div className="fade-left" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '8rem', background: 'linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)', pointerEvents: 'none', zIndex: 5 }} />
            <div className="fade-right" style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '8rem', background: 'linear-gradient(270deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%)', pointerEvents: 'none', zIndex: 5 }} />

            <style>{`
                .broadcast-card {
                    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                }
                .broadcast-card:hover {
                    transform: translateY(-4px) scale(1.02);
                    box-shadow: 0 12px 24px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.8) !important;
                    background: rgba(255, 255, 255, 0.95) !important;
                }
                .broadcast-icon-pulse {
                    animation: subtlePulse 2s infinite;
                }
                @keyframes subtlePulse {
                    0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
                    70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
                }
                .notification-badge-pulse {
                    animation: badgePulse 2s infinite;
                }
                @keyframes badgePulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                    100% { transform: scale(1); }
                }
                @keyframes newPillPulse {
                    0% { opacity: 1; }
                    50% { opacity: 0.7; }
                    100% { opacity: 1; }
                }
                @media (max-width: 768px) {
                    .broadcast-container {
                        flex-direction: column !important;
                        align-items: center !important;
                        gap: 1rem;
                        padding: 0 1rem !important;
                        width: 100% !important;
                    }
                    .broadcast-header {
                        display: flex !important;
                        flex-direction: column !important;
                        text-align: center;
                        border-right: none !important;
                        border-bottom: 2px solid rgba(0,0,0,0.05) !important;
                        margin-right: 0 !important;
                        padding-right: 0 !important;
                        padding-bottom: 1rem !important;
                        width: 100%;
                        align-items: center !important;
                        gap: 1rem !important;
                    }
                    .broadcast-header > div > p {
                        justify-content: center;
                    }
                    .fade-left, .fade-right {
                        display: none !important;
                    }
                    .broadcast-card {
                        width: 280px !important;
                        padding: 1.25rem !important;
                    }
                    .broadcast-track-container {
                        padding-top: 1rem !important;
                        overflow: visible !important;
                    }
                }
            `}</style>
        </section>
    );
}
